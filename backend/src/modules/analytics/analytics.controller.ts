// ── analytics.controller.ts ──────────────────────────────────────────────────
import { Controller, Get, Query } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Get('kpis')
  getKPIs(
    @Query('userId') userId: string,
    @Query('statementIds') statementIds?: string,
  ) {
    const ids = statementIds ? statementIds.split(',') : undefined;
    return this.analytics.getKPIs(userId, ids);
  }
}
