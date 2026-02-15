import { Module } from '@nestjs/common';
import { AnalysisService } from './analysis.service';
import { AnalysisController } from './analysis.controller';
import { AuthModule } from '../auth/auth.module';
import { SecurityCheckService } from '../security-check.service';
import { RiskEngineService } from '../risk-engine.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  imports: [AuthModule],
  providers: [AnalysisService, SecurityCheckService, RiskEngineService, PrismaService],
  controllers: [AnalysisController],
  exports: [AnalysisService],
})
export class AnalysisModule {}
