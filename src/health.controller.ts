import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get('health')
  healthCheck() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'EnvZilla Webhook Server',
      version: '1.0.0',
    };
  }

  @Get()
  root() {
    return {
      message: 'EnvZilla is alive! 👹',
      endpoints: {
        webhook: 'POST /webhook/github',
        health: 'GET /health',
      },
    };
  }
}
