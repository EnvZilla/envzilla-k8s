import { Module } from '@nestjs/common';
import { WebhookModule } from './webhook/webhook.module';
import { HealthController } from './health.controller';

@Module({
  imports: [WebhookModule],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
