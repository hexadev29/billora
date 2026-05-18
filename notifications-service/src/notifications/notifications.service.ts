import { BadRequestException, Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { buildCredentialsHtml, buildOtpHtml } from './notification-templates';

@Injectable()
export class NotificationsService {
  constructor(private mailerService: MailerService) {}

  async sendOtp(email: string, otp: string) {
    const normalizedEmail = this.normalizeEmail(email);
    if (!otp || typeof otp !== 'string') {
      throw new BadRequestException('otp is required');
    }

    await this.mailerService.sendMail({
      from: process.env.EMAIL_NO_REPLY,
      to: normalizedEmail,
      subject: 'Your OTP Code for Billora Login',
      html: buildOtpHtml(otp),
    });

    return { success: true };
  }

  async sendCredentials(email: string, password: string) {
    const normalizedEmail = this.normalizeEmail(email);
    if (!password || typeof password !== 'string') {
      throw new BadRequestException('password is required');
    }

    await this.mailerService.sendMail({
      from: process.env.EMAIL_NO_REPLY,
      to: normalizedEmail,
      subject: 'Your Billora Account Credentials',
      html: buildCredentialsHtml(normalizedEmail, password),
    });

    return { success: true };
  }

  private normalizeEmail(email: string) {
    if (!email || typeof email !== 'string') {
      throw new BadRequestException('email is required');
    }

    return email.trim();
  }
}
