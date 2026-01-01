import { Controller, Post, Body, Headers, Logger, HttpCode } from '@nestjs/common';
import { WebhookService } from './webhook.service';

@Controller('webhook')
export class WebhookController {
  private readonly logger = new Logger(WebhookController.name);

  constructor(private readonly webhookService: WebhookService) {}

  @Post('github')
  @HttpCode(200)
  async handleGitHubWebhook(
    @Body() payload: any,
    @Headers('x-github-event') event: string,
    @Headers('x-hub-signature-256') signature: string,
  ) {
    this.logger.log(`Received GitHub webhook event: ${event}`);

    if (event === 'pull_request') {
      const action = payload.action;
      
      if (action === 'opened') {
        this.logger.log('New PR opened - triggering process');
        await this.webhookService.handlePullRequestOpened(payload);
      }
    }

    return { received: true };
  }
}
