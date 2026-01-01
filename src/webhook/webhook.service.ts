import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);

  verifySignature(payload: any, signature: string): boolean {
    const secret = process.env.GITHUB_WEBHOOK_SECRET;
    
    if (!secret) {
      this.logger.warn('GITHUB_WEBHOOK_SECRET is not set');
      return true;
    }

    const hmac = crypto.createHmac('sha256', secret);
    const digest = 'sha256=' + hmac.update(JSON.stringify(payload)).digest('hex');
    
    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(digest)
    );
  }

  async handlePullRequestOpened(payload: any): Promise<void> {
    const prNumber = payload.number;
    const prTitle = payload.pull_request?.title;
    const prUrl = payload.pull_request?.html_url;
    const repository = payload.repository?.full_name;
    const branch = payload.pull_request?.head?.ref;
    const author = payload.pull_request?.user?.login;

    this.logger.log('=== PR Opened ===');
    this.logger.log(`Repository: ${repository}`);
    this.logger.log(`PR #${prNumber}: ${prTitle}`);
    this.logger.log(`Branch: ${branch}`);
    this.logger.log(`Author: ${author}`);
    this.logger.log(`URL: ${prUrl}`);

    this.logger.log('Webhook processing completed');
  }
}
