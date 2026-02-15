import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Param,
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';
import { AnalysisService } from './analysis/analysis.service';
import { JwtAuthGuard } from './auth/jwt-auth.guard';

@Controller()
export class ApiController {
  constructor(private readonly analysisService: AnalysisService) {}

  // Simple developer-facing alias for creating analyses via JWT-authenticated requests
  @Post('analyze')
  @UseGuards(JwtAuthGuard)
  async analyze(
    @Body() body: { url: string; webhook_url?: string },
    @Req() req: any,
  ) {
    if (!body?.url) {
      throw new UnauthorizedException('url is required');
    }
    const userId = req.user.sub;
    const analysis = await this.analysisService.createAnalysis(
      'url',
      body.url,
      userId,
      body.webhook_url,
    );
    return {
      id: analysis.id,
      status: analysis.status,
    };
  }

  // Webhook signature verification helper
  @Post('webhook/verify')
  async verifyWebhook(@Body() body: any, @Req() req: any) {
    const signature = req.headers['x-deepcheck-signature'] as string | undefined;
    const secret = process.env.WEBHOOK_SECRET;

    if (!secret || !signature) {
      return { valid: false };
    }

    const crypto = await import('crypto');
    const expected = crypto
      .createHmac('sha256', secret)
      .update(JSON.stringify(body))
      .digest('hex');

    return { valid: expected === signature };
  }
}

