import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AnalysisModule } from './analysis/analysis.module';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { MailService } from './mail/mail.service';
import { ApiController } from './api.controller';

@Module({
  imports: [AnalysisModule, PrismaModule, AuthModule],
  controllers: [AppController, ApiController],
  providers: [AppService, PrismaService, MailService],
})
export class AppModule {}
