import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';
const FormData = require('form-data');

@Injectable()
export class AnalysisService {
  private readonly logger = new Logger(AnalysisService.name);
  constructor(private prisma: PrismaService) {}

  async getMetadata(url: string) {
    try {
      const modelServiceUrl = process.env.MODEL_SERVICE_URL || 'http://localhost:8000';
      const response = await axios.post(`${modelServiceUrl}/metadata`, { url });
      return response.data;
    } catch (error) {
      this.logger.error(`Failed to fetch metadata for ${url}: ${error.message}`);
      return null;
    }
  }

  async createAnalysis(type: string, source: string) {
    this.logger.log(`Creating analysis for ${type}: ${source}`);
    const analysis = await this.prisma.analysis.create({
      data: {
        type,
        source,
        status: 'pending',
      },
    });

    // Start analysis asynchronously
    this.runAnalysis(analysis.id, source);

    return analysis;
  }

  async uploadAndAnalyze(file: Express.Multer.File) {
    this.logger.log(`Creating file analysis for ${file.originalname}`);
    const analysis = await this.prisma.analysis.create({
      data: {
        type: 'file',
        source: file.originalname,
        status: 'pending',
      },
    });

    // Start analysis asynchronously
    this.runFileAnalysis(analysis.id, file);

    return analysis;
  }

  async runFileAnalysis(id: string, file: Express.Multer.File) {
    try {
      this.logger.log(`Starting file analysis for ${id}`);
      await this.prisma.analysis.update({
        where: { id },
        data: { status: 'processing' },
      });

      const modelServiceUrl = process.env.MODEL_SERVICE_URL || 'http://localhost:8000';
      this.logger.log(`Sending file to model service: ${modelServiceUrl}/analyze-file`);
      
      const formData = new FormData();
      formData.append('file', file.buffer, {
        filename: file.originalname,
        contentType: file.mimetype,
      });
      formData.append('type', 'file');

      const response = await axios.post(`${modelServiceUrl}/analyze-file`, formData, {
        headers: {
          ...formData.getHeaders(),
        },
        timeout: 600000, // 10 minutes for large files
      });

      this.logger.log(`Model service response for ${id}: ${response.status}`);

      await this.prisma.analysis.update({
        where: { id },
        data: {
          status: 'completed',
          result: JSON.stringify(response.data),
        },
      });
      this.logger.log(`Analysis ${id} completed`);
    } catch (error) {
      this.logger.error(`File analysis ${id} failed: ${error.message}`);
      if (error.response) {
        this.logger.error(`Model service error data: ${JSON.stringify(error.response.data)}`);
      }
      await this.prisma.analysis.update({
        where: { id },
        data: {
          status: 'failed',
          result: JSON.stringify({ error: error.message, details: error.response?.data }),
        },
      });
    }
  }

  async runAnalysis(id: string, source: string) {
    try {
      this.logger.log(`Starting URL analysis for ${id}`);
      await this.prisma.analysis.update({
        where: { id },
        data: { status: 'processing' },
      });

      // Send it to the FastAPI service
      const modelServiceUrl = process.env.MODEL_SERVICE_URL || 'http://localhost:8000';
      this.logger.log(`Sending URL to model service: ${modelServiceUrl}/analyze`);
      
      const response = await axios.post(`${modelServiceUrl}/analyze`, {
        source,
        type: source.startsWith('http') ? 'url' : 'path',
      }, {
        timeout: 600000, // 10 minutes for slow downloads/processing
      });

      this.logger.log(`Model service response for ${id}: ${response.status}`);

      await this.prisma.analysis.update({
        where: { id },
        data: {
          status: 'completed',
          result: JSON.stringify(response.data),
        },
      });
      this.logger.log(`Analysis ${id} completed`);
    } catch (error) {
      this.logger.error(`URL analysis ${id} failed: ${error.message}`);
      if (error.response) {
        this.logger.error(`Model service error data: ${JSON.stringify(error.response.data)}`);
      }
      await this.prisma.analysis.update({
        where: { id },
        data: {
          status: 'failed',
          result: JSON.stringify({ error: error.message, details: error.response?.data }),
        },
      });
    }
  }

  async getAllAnalyses() {
    const analyses = await this.prisma.analysis.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return analyses.map(a => ({
      ...a,
      result: a.result ? JSON.parse(a.result) : null
    }));
  }

  async getAnalysisById(id: string) {
    const analysis = await this.prisma.analysis.findUnique({
      where: { id },
    });
    if (!analysis) return null;
    return {
      ...analysis,
      result: analysis.result ? JSON.parse(analysis.result) : null
    };
  }
}
