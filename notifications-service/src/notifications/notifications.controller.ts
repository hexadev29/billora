import { Body, Controller, Post } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private notificationsService: NotificationsService) {}

  @Post('otp')
  async sendOtp(@Body() body: { email: string; otp: string }) {
    return this.notificationsService.sendOtp(body.email, body.otp);
  }

  @Post('credentials')
  async sendCredentials(@Body() body: { email: string; password: string }) {
    return this.notificationsService.sendCredentials(body.email, body.password);
  }
}
