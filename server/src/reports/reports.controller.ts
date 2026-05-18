import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { ReportsService } from './reports.service';

@Controller('/api/v1/reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('summary')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getSummary() {
    return this.reportsService.getSummary();
  }
}
