import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Req,
  Res,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() body: any) {
    return this.authService.registerLocalUser(body);
  }

  @Post('firebase')
  async firebaseAuth(@Body('idToken') idToken: string) {
    return this.authService.verifyFirebaseToken(idToken);
  }

  @Post('login')
  async login(@Body() body: any) {
    const user = await this.authService.validateLocalUser(body);
    return this.authService.login(user);
  }
}
