import { Controller, Get } from '@nestjs/common';

@Controller('/api/v1')
export class AppController {
  @Get('/health')
  health() {
    return {
      status: 'Billora Backend Running',
    };
  }
}
