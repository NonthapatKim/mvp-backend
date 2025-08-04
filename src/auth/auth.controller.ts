// auth.controller.ts
import {
  Controller,
  Post,
  Body,
  Res,
  UseGuards,
  Get,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginGoogleDto } from './dto/login-google.dto';
import { Response } from 'express';
import { JwtAuthGuard } from './jwt-auth.guard';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async loginWithGoogle(
    @Body() dto: LoginGoogleDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token } = await this.authService.loginWithGoogle(dto);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return { message: 'Login successful' };
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getUserProfile(@Req() req: Request) {
    const jwtPayload = req['user'] as JwtPayload;
    const user = await this.authService.getUserById(jwtPayload.sub);
    return { user };
  }

  @Post('logout')
  logout(@Res() res: Response) {
    res.clearCookie('token', {
      path: '/',
    });

    return res.status(200).json({ message: 'Logged out successfully' });
  }
}
