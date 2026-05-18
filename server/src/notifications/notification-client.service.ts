import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';

@Injectable()
export class NotificationClientService {
  private readonly logger = new Logger(NotificationClientService.name);
  private readonly baseUrl = (process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:8090').replace(
    /\/+$/,
    '',
  );

  async sendOtp(email: string, otp: string) {
    await this.post('/notifications/otp', { email, otp });
  }

  async sendCredentials(email: string, password: string) {
    await this.post('/notifications/credentials', { email, password });
  }

  private async post(path: string, payload: Record<string, string>) {
    const url = `${this.baseUrl}${path}`;
    let response: Response;

    try {
      response = await fetch(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      this.logger.error(`Notification service unreachable at ${url}`, error as Error);
      throw new InternalServerErrorException('Notification service unreachable');
    }

    if (!response.ok) {
      const responseBody = await response.text().catch(() => '');
      this.logger.error(
        `Notification service error (${response.status}) at ${url}: ${responseBody}`,
      );
      throw new InternalServerErrorException('Notification service failed');
    }
  }
}
