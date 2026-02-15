import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';
import * as crypto from 'crypto';
import { SecurityCheckService } from '../security-check.service';
import { RiskEngineService } from '../risk-engine.service';
const FormData = require('form-data');

@Injectable()
export class AnalysisService {
  private readonly logger = new Logger(AnalysisService.name);
  constructor(
    private prisma: PrismaService,
    private securityCheck: SecurityCheckService,
    private riskEngine: RiskEngineService,
  ) {}

  async getMetadata(url: string) {
    try {
      const modelServiceUrl =
        process.env.MODEL_SERVICE_URL || 'http://localhost:8000';
      const response = await axios.post(`${modelServiceUrl}/metadata`, { url });
      return response.data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch metadata for ${url}: ${error.message}`,
      );
      return null;
    }
  }

  async createAnalysis(
    type: string,
    source: string,
    userId?: string,
    webhookUrl?: string,
  ) {
    this.logger.log(
      `Creating analysis for ${type}: ${source} (User: ${userId || 'anonymous'})`,
    );
    const analysis = await this.prisma.analysis.create({
      data: {
        type,
        source,
        status: 'pending',
        userId: userId || null,
        webhookUrl: webhookUrl || null,
      },
    });

    // Start analysis asynchronously
    this.runAnalysis(analysis.id, source);

    return analysis;
  }

  async uploadAndAnalyze(file: Express.Multer.File, userId?: string) {
    this.logger.log(
      `Creating file analysis for ${file.originalname} (User: ${userId || 'anonymous'})`,
    );
    const analysis = await this.prisma.analysis.create({
      data: {
        type: 'file',
        source: file.originalname,
        status: 'pending',
        userId: userId || null,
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

      const modelServiceUrl =
        process.env.MODEL_SERVICE_URL || 'http://localhost:8000';
      this.logger.log(
        `Sending file to model service: ${modelServiceUrl}/analyze-file`,
      );

      const formData = new FormData();
      formData.append('file', file.buffer, {
        filename: file.originalname,
        contentType: file.mimetype,
      });
      formData.append('type', 'file');

      const response = await axios.post(
        `${modelServiceUrl}/analyze-file`,
        formData,
        {
          headers: {
            ...formData.getHeaders(),
          },
          timeout: 600000, // 10 minutes for large files
        },
      );

      this.logger.log(`Model service response for ${id}: ${response.status}`);

      const updated = await this.prisma.analysis.update({
        where: { id },
        data: {
          status: 'completed',
          result: JSON.stringify(response.data),
        },
      });
      this.logger.log(`Analysis ${id} completed`);

      await this.sendWebhookIfNeeded(updated);
    } catch (error) {
      this.logger.error(`File analysis ${id} failed: ${error.message}`);
      if (error.response) {
        this.logger.error(
          `Model service error data: ${JSON.stringify(error.response.data)}`,
        );
      }
      const failed = await this.prisma.analysis.update({
        where: { id },
        data: {
          status: 'failed',
          result: JSON.stringify({
            error: error.message,
            details: error.response?.data,
          }),
        },
      });
      await this.sendWebhookIfNeeded(failed);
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
      const modelServiceUrl =
        process.env.MODEL_SERVICE_URL || 'http://localhost:8000';
      this.logger.log(
        `Sending URL to model service: ${modelServiceUrl}/analyze`,
      );

      const response = await axios.post(
        `${modelServiceUrl}/analyze`,
        {
          source,
          type: source.startsWith('http') ? 'url' : 'path',
        },
        {
          timeout: 600000, // 10 minutes for slow downloads/processing
        },
      );

      this.logger.log(`Model service response for ${id}: ${response.status}`);

      // Optionally enrich with security signals and risk scoring for URL sources
      let enrichedResult = response.data;
      try {
        if (source.startsWith('http')) {
          const urlObj = new URL(source);
          const domain = urlObj.hostname;
          const securitySignals = await this.securityCheck.collectSignals(
            source,
            domain,
          );

          // Map AI fake probability and behavioral score if present in model-service response
          const aiFakeProbability =
            typeof response.data?.confidence === 'number'
              ? response.data.confidence
              : typeof response.data?.is_fake === 'boolean'
              ? response.data.is_fake
                ? 0.9
                : 0.1
              : 0;

          const behavioralFlagsScore =
            typeof response.data?.behavioral_flags_score === 'number'
              ? response.data.behavioral_flags_score
              : 0;

          const risk = this.riskEngine.compute({
            security: securitySignals,
            aiFakeProbability,
            behavioralFlagsScore,
          });

          enrichedResult = {
            ...response.data,
            security_signals: securitySignals,
            risk_score: risk.riskScore,
            final_risk_level: risk.finalRiskLevel,
          };
        }
      } catch (riskError: any) {
        this.logger.warn(
          `Risk enrichment failed for analysis ${id}: ${riskError.message}`,
        );
      }

      const updated = await this.prisma.analysis.update({
        where: { id },
        data: {
          status: 'completed',
          result: JSON.stringify(enrichedResult),
        },
      });
      this.logger.log(`Analysis ${id} completed`);

      await this.sendWebhookIfNeeded(updated);
    } catch (error) {
      this.logger.error(`URL analysis ${id} failed: ${error.message}`);
      if (error.response) {
        this.logger.error(
          `Model service error data: ${JSON.stringify(error.response.data)}`,
        );
      }
      const failed = await this.prisma.analysis.update({
        where: { id },
        data: {
          status: 'failed',
          result: JSON.stringify({
            error: error.message,
            details: error.response?.data,
          }),
        },
      });
      await this.sendWebhookIfNeeded(failed);
    }
  }

  async getAllAnalyses(userId?: string) {
    try {
      const where = userId ? { userId } : {};
      const analyses = await this.prisma.analysis.findMany({
        where,
        orderBy: { createdAt: 'desc' },
      });
      return analyses.map((a) => ({
        ...a,
        result: a.result ? JSON.parse(a.result) : null,
      }));
    } catch (error) {
      this.logger.error(`Failed to fetch all analyses for user ${userId}: ${error.message}`);
      throw error;
    }
  }

  async getAnalysisById(id: string) {
    try {
      const analysis = await this.prisma.analysis.findUnique({
        where: { id },
      });
      if (!analysis) return null;
      return {
        ...analysis,
        result: analysis.result ? JSON.parse(analysis.result) : null,
      };
    } catch (error) {
      this.logger.error(`Failed to fetch analysis ${id}: ${error.message}`);
      throw error;
    }
  }

  private async sendWebhookIfNeeded(analysis: any) {
    if (!analysis || !analysis.webhookUrl) {
      return;
    }

    const payload = {
      id: analysis.id,
      status: analysis.status,
      result: analysis.result ? JSON.parse(analysis.result) : null,
    };

    const secret = process.env.WEBHOOK_SECRET;
    const bodyString = JSON.stringify(payload);

    const headers: Record<string, string> = {
      'content-type': 'application/json',
    };

    if (secret) {
      const signature = crypto
        .createHmac('sha256', secret)
        .update(bodyString)
        .digest('hex');
      headers['x-deepcheck-signature'] = signature;
    }

    try {
      this.logger.log(
        `Sending webhook for analysis ${analysis.id} to ${analysis.webhookUrl}`,
      );
      await axios.post(analysis.webhookUrl, payload, {
        headers,
        timeout: 10000,
      });
    } catch (error: any) {
      this.logger.error(
        `Failed to deliver webhook for ${analysis.id}: ${error.message}`,
      );
    }
  }
}
