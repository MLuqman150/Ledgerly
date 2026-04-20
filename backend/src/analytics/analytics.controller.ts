import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('spending-by-category')
  getSpendingByCategory(@Request() req) {
    return this.analyticsService.getSpendingByCategory(req.user.id);
  }

  @Get('monthly-trends')
  getMonthlyTrends(@Request() req) {
    return this.analyticsService.getMonthlyTrends(req.user.id);
  }
}
