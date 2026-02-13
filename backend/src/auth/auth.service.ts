import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(details: any) {
    const user = await this.prisma.user.upsert({
      where: { providerId: details.providerId },
      update: {
        email: details.email,
        name: details.name,
        avatar: details.avatar,
      },
      create: {
        email: details.email,
        name: details.name,
        avatar: details.avatar,
        provider: details.provider,
        providerId: details.providerId,
      },
    });
    return user;
  }

  async register(details: any) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: details.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(details.password, 10);

    const user = await this.prisma.user.create({
      data: {
        email: details.email,
        name: details.name,
        password: hashedPassword,
        provider: 'local',
      },
    });

    return this.login(user);
  }

  async validateLocalUser(details: any) {
    const user = await this.prisma.user.findUnique({
      where: { email: details.email },
    });

    if (!user || !user.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(details.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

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
