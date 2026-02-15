import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseInterceptors,
  UploadedFile,
  Logger,
  UseGuards,
  Req,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { AnalysisService } from './analysis.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('analysis')
export class AnalysisController {
  private readonly logger = new Logger(AnalysisController.name);
  constructor(private readonly analysisService: AnalysisService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() body: { type: string; source: string },
    @Req() req: any,
  ) {
    const userId = req.user.sub;
    this.logger.log(
      `Received analysis request from user ${userId}: ${JSON.stringify(body)}`,
    );
    try {
      return await this.analysisService.createAnalysis(body.type, body.source, userId);
    } catch (error) {
      this.logger.error(`Failed to create analysis for user ${userId}: ${error.message}`);
      throw error;
    }
  }

  @Post('metadata')
  @UseGuards(JwtAuthGuard)
  async getMetadata(@Body() body: { url: string }) {
    this.logger.log(`Fetching metadata for: ${body.url}`);
    const meta = await this.analysisService.getMetadata(body.url);
    // Always return a JSON object so the frontend can safely parse it
    if (!meta) {
      return { found: false };
    }
    return meta;
  }

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file: Express.Multer.File, @Req() req: any) {
    const userId = req.user.sub;
    this.logger.log(
      `Received file upload request from user ${userId}: ${file?.originalname}`,
    );
    return this.analysisService.uploadAndAnalyze(file, userId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Req() req: any, @Query('all') all?: string) {
    // If all=true and user is admin (optional logic), show all. For now, just user's own.
    const userId = req.user.sub;
    return this.analysisService.getAllAnalyses(userId);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string) {
    this.logger.log(`Polling status for analysis: ${id}`);
    const analysis = await this.analysisService.getAnalysisById(id);
    if (!analysis) {
      throw new NotFoundException(`Analysis with ID ${id} not found`);
    }
    return analysis;
  }
}
