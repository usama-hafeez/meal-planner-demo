import { BadRequestException, Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ReportsService } from './reports.service';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportsController {
  constructor(private readonly reports: ReportsService) {}

  @Get('daily-production')
  dailyProduction(@Query('date') date: string) {
    if (!DATE_RE.test(date ?? '')) throw new BadRequestException('date must be YYYY-MM-DD');
    return this.reports.dailyProduction(date);
  }

  @Get('orders-by-plan')
  ordersByPlan(@Query('dateFrom') dateFrom: string, @Query('dateTo') dateTo: string) {
    if (!DATE_RE.test(dateFrom ?? '') || !DATE_RE.test(dateTo ?? '')) {
      throw new BadRequestException('dateFrom and dateTo must be YYYY-MM-DD');
    }
    return this.reports.ordersByPlan(dateFrom, dateTo);
  }
}
