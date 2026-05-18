import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { CurrentUser } from './current-user.decorator';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt.guard';
import type { AuthenticatedUser } from './authenticated-user.type';

@Controller('/api/v1/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @Post('verify-otp')
  verifyOtp(@Body() body: { email: string; otp: string }) {
    return this.authService.verifyOtp(body.email, body.otp);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getprofile(@CurrentUser() user: AuthenticatedUser) {
    return user;
  }

  @Post('select-store')
  @UseGuards(JwtAuthGuard)
  selectStore(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: { storeId: string },
  ) {
    return this.authService.selectStore(user.userId, body.storeId);
  }
}
