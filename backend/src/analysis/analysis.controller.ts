import { Controller, Get, Post, Body, Param, UseInterceptors, UploadedFile, Logger } from '@nestjs/common';
import { AnalysisService } from './analysis.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('analysis')
export class AnalysisController {
  private readonly logger = new Logger(AnalysisController.name);
  constructor(private readonly analysisService: AnalysisService) {}

  @Post()
  async create(@Body() body: { type: string; source: string }) {
    this.logger.log(`Received analysis request: ${JSON.stringify(body)}`);
    return this.analysisService.createAnalysis(body.type, body.source);
  }

  @Post('metadata')
  async getMetadata(@Body() body: { url: string }) {
    this.logger.log(`Fetching metadata for: ${body.url}`);
    return this.analysisService.getMetadata(body.url);
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    this.logger.log(`Received file upload request: ${file?.originalname}`);
    return this.analysisService.uploadAndAnalyze(file);
  }

  @Get()
  async findAll() {
    return this.analysisService.getAllAnalyses();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    this.logger.log(`Polling status for analysis: ${id}`);
    return this.analysisService.getAnalysisById(id);
  }
}
