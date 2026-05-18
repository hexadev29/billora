import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { DashboardService } from './dashboard.service';

@Controller('/api/v1/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getSummary() {
    return this.dashboardService.getSummary();
  }
}
