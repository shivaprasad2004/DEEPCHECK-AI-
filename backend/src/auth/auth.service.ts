import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { MailService } from '../mail/mail.service';
import * as bcrypt from 'bcrypt';
import * as admin from 'firebase-admin';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class AuthService {
  private logFile = path.join(process.cwd(), 'auth.log');

  private log(message: string) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}\n`;
    try {
      fs.appendFileSync(this.logFile, logMessage);
    } catch (err) {
      console.error('Failed to write to auth.log:', err);
    }
    console.log(message);
  }

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private mailService: MailService,
  ) {
    if (!admin.apps.length) {
      const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
      if (!serviceAccountPath) {
        throw new Error(
          'FIREBASE_SERVICE_ACCOUNT_PATH is not defined in environment variables',
        );
      }
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccountPath),
      });
    }
  }

  async verifyFirebaseToken(idToken: string) {
    this.log('Attempting to verify Firebase token...');
    try {
      const decodedToken = await admin.auth().verifyIdToken(idToken);
      this.log(`Token decoded successfully for: ${decodedToken.email}`);
      const { email, name, picture, uid, firebase } = decodedToken;

      if (!email) {
        throw new UnauthorizedException('Email is required from Firebase');
      }

      const normalizedEmail = email.toLowerCase().trim();

      const provider =
        firebase.sign_in_provider === 'google.com'
          ? 'google'
          : firebase.sign_in_provider === 'github.com'
            ? 'github'
            : 'firebase';

      const userName = name || normalizedEmail.split('@')[0];

      const user = await this.prisma.user.upsert({
        where: { email: normalizedEmail },
        update: {
          name: userName,
          avatar: picture,
          providerId: uid,
          provider,
        },
        create: {
          email: normalizedEmail,
          name: userName,
          avatar: picture,
          providerId: uid,
          provider,
        },
      });

      return this.login(user);
    } catch (error) {
      this.log(`Firebase token verification failed: ${error.message}`);
      throw new UnauthorizedException('Invalid Firebase token');
    }
  }

  async sendRegistrationOtp(email: string) {
    const normalizedEmail = email.toLowerCase().trim();
    this.log(`Requesting OTP for: ${normalizedEmail}`);
    const existingUser = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (existingUser) {
      this.log(`Registration failed: Email ${normalizedEmail} already exists`);
      throw new ConflictException('Email already exists');
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await this.prisma.otp.create({
      data: {
        email,
        code: otp,
        expiresAt,
      },
    });

    try {
      await this.mailService.sendOtp(email, otp);
      this.log(`OTP sent successfully to: ${email}`);
    } catch (error) {
      this.log(`Failed to send email to ${email}: ${error.message}`);
      this.log(`DEVELOPMENT MODE: OTP for ${email} is ${otp}`);
      // throw error; // Re-throw for now to let user know it failed
    }
    return { message: 'OTP sent to email' };
  }

  async registerLocalUser(details: { name: string; email: string; password: string }) {
    const normalizedEmail = details.email.toLowerCase().trim();
    this.log(`Registering local user: ${normalizedEmail}`);

    const existingUser = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (existingUser) {
      this.log(`Registration failed: Email ${normalizedEmail} already exists`);
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(details.password, 10);

    try {
      const user = await this.prisma.user.create({
        data: {
          email: normalizedEmail,
          name: details.name,
          password: hashedPassword,
          provider: 'local',
        },
      });
      this.log(`Local user created successfully: ${user.id}`);
      return this.login(user);
    } catch (error: any) {
      this.log(`Error creating local user ${normalizedEmail}: ${error.message}`);
      if (error.code === 'P2002') {
        throw new ConflictException('Email already exists');
      }
      throw error;
    }
  }

  async verifyOtpAndRegister(details: any) {
    const { email, code, password, name } = details;
    const normalizedEmail = email.toLowerCase().trim();
    this.log(`Verifying OTP and registering for: ${normalizedEmail}`);

    const otpRecord = await this.prisma.otp.findFirst({
      where: {
        email: normalizedEmail,
        code,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!otpRecord) {
      this.log(
        `Registration failed: Invalid or expired OTP for ${normalizedEmail}`,
      );
      throw new BadRequestException('Invalid or expired OTP');
    }

    await this.prisma.otp.delete({ where: { id: otpRecord.id } });

    const hashedPassword = await bcrypt.hash(password, 10);
    this.log('Creating user in database...');

    try {
      const user = await this.prisma.user.create({
        data: {
          email: normalizedEmail,
          name,
          password: hashedPassword,
          provider: 'local',
        },
      });
      this.log(`User created successfully: ${user.id}`);
      return this.login(user);
    } catch (error) {
      this.log(`Error creating user ${normalizedEmail}: ${error.message}`);
      if (error.code === 'P2002') {
        throw new ConflictException('Email already exists');
      }
      throw error;
    }
  }

  async validateLocalUser(details: any) {
    this.log(`Attempting manual login for: ${details.email}`);

    // Normalize email
    const normalizedEmail = details.email.toLowerCase().trim();

    const user = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      this.log(`Manual login failed: User ${normalizedEmail} not found`);
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.password) {
      this.log(
        `Manual login failed: User ${normalizedEmail} has no password (likely OAuth user)`,
      );
      throw new UnauthorizedException('Please login using your social account');
    }

    this.log(`User found. Comparing passwords for ${normalizedEmail}...`);
    const isPasswordValid = await bcrypt.compare(
      details.password,
      user.password,
    );
    this.log(
      `Password comparison result for ${normalizedEmail}: ${isPasswordValid}`,
    );

    if (!isPasswordValid) {
      this.log(`Manual login failed: Invalid password for ${normalizedEmail}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    this.log(`Manual login successful for: ${normalizedEmail}`);
    return user;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
      },
    };
  }
}
