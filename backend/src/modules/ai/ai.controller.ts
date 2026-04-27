// ── ai.controller.ts ──────────────────────────────────────────────────────────
import { Controller, Post, Delete, Body, Query } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post('chat')
  async chat(
    @Body('userId') userId: string,
    @Body('message') message: string,
  ) {
    const reply = await this.ai.chat(userId, message);
    return { reply };
  }

  @Delete('history')
  clearHistory(@Query('userId') userId: string) {
    return this.ai.clearHistory(userId);
  }
}

// ── ai.module.ts ──────────────────────────────────────────────────────────────
import { Module } from '@nestjs/common';
import { AnalyticsModule } from '../analytics/analytics.module';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { AiController as _ctrl } from './ai.controller';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { AiService as _svc } from './ai.service';
