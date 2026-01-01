# EnvZilla: Unleash Monstrously Powerful Preview Environments 👹

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Node.js >=20](https://img.shields.io/badge/Node.js-%3E%3D20-brightgreen.svg)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-11.x-red.svg)](https://nestjs.com/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#-contributing)

**EnvZilla** is an open-source GitOps monster that awakens to create and destroy ephemeral preview environments for your GitHub pull requests. It unleashes an isolated Kubernetes environment for every `opened` PR and tears it down when the PR is `closed`, posting real-time battle updates directly to the pull request conversation.

This project is engineered to be a powerful, secure, and scalable beast, using webhooks and secure token-based operations.

## 📑 Table of Contents

- [How The Beast Works](#️-how-the-beast-works)
- [Key Features](#-key-features)
- [Architecture](#️-architecture)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started-the-taming-manual)
- [Configuration](#-configuration)
- [Usage](#️-usage)
- [Troubleshooting](#️-troubleshooting)
- [Contributing](#-contributing)
- [Contact & Support](#-contact--support)

## 🏗️ How The Beast Works

When a pull request is born, EnvZilla awakens!

1. **Webhook Trigger**: A GitHub webhook event pokes the beast.
2. **Validation**: The server validates the webhook signature using your secret.
3. **Build Process**: The system clones the branch and creates a Kubernetes namespace.
4. **The Roar**: When complete, a link to the preview environment is provided.

When the PR is closed, the beast returns to put the environment back to sleep. 😴

## ✨ Key Features

* **Secure Webhook Verification**: Only accepts authenticated webhook requests.
* **Automated Kubernetes Lifecycle**: Automatically creates, manages, and destroys namespaces in sync with PR events.
* **Isolated Environments**: Each preview runs in its own namespace for maximum security and isolation.
* **Resource Management**: Smart allocation prevents environment sprawl from consuming your cluster.
* **Real-Time Status Updates**: Monitor deployment status via API endpoints.
* **Health Monitoring**: Built-in health checks ensure system stability.

## 🏛️ Architecture

EnvZilla is built on NestJS framework and consists of modular components:

1. **Webhook Module**: Handles GitHub webhook events and signature verification
2. **Kubernetes Integration** (Coming Soon): Manages namespace and resource creation
3. **GitHub Integration** (Coming Soon): Posts status updates back to pull requests

This architecture provides scalability and security by leveraging NestJS's dependency injection and modular design.

## 📋 Prerequisites

Before you can tame this beast, make sure you have:

* **Kubernetes cluster** access (local or cloud)
* **Node.js 20+** for development
* **npm** package manager
* A **GitHub repository** with webhook permissions configured

## 🚀 Getting Started (The Taming Manual)

1. **Clone this repository**:
   ```bash
   git clone https://github.com/yourusername/envzilla-k8s.git
   cd envzilla-k8s
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up your environment**:
   * Create a `.env` file in the root directory:
     ```env
     PORT=5000
     GITHUB_WEBHOOK_SECRET=your_webhook_secret_here
     ```

4. **Start the server** (choose one method):
   ```bash
   # Development mode with watch
   npm run start:dev
   
   # Production build
   npm run build
   npm run start:prod
   ```

5. **Configure your GitHub repository webhook**:
   * Go to your repository → Settings → Webhooks → Add webhook
   * Set Payload URL to `https://your-domain.com/webhook/github`
   * Set Content type to `application/json`
   * Set Secret to the same value as `GITHUB_WEBHOOK_SECRET` in your `.env`
   * Select "Let me select individual events" and choose "Pull requests"

6. **Test your webhook**:
   ```bash
   curl -X POST http://localhost:5000/webhook/github \
     -H "Content-Type: application/json" \
     -H "X-GitHub-Event: pull_request" \
     -d '{"action":"opened","number":1}'
   ```

## ⚙️ Configuration

EnvZilla can be tamed through environment variables:

| Variable | Description | Default |
|----------|-------------|---------||
| `PORT` | Port for the API server | `5000` |
| `GITHUB_WEBHOOK_SECRET` | Secret for webhook verification | *Required* |

## 🕹️ Usage

1. Go to the repository where you configured the webhook
2. **Open a new Pull Request**
3. EnvZilla will process the PR and prepare the environment
4. **Monitor the logs** for deployment status
5. **Close the Pull Request**
6. EnvZilla will clean up the environment

### API Endpoints

- **`POST /webhook/github`**: Webhook endpoint for GitHub events

## 🧪 Testing

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

## ⚠️ Troubleshooting

### Common Issues

| Problem | Solution |
|---------|----------|
| Webhook not triggering | Check your webhook configuration and secret |
| Server won't start | Check that all required environment variables are set |
| Signature verification fails | Verify that webhook secret matches in both GitHub and .env |
| Port already in use | Change PORT in .env or stop the conflicting process |

## 🌟 Contributing

We love contributions from our community! Whether it's:

- 🐛 Bug reports and fixes
- ✨ New features
- 📚 Documentation improvements
- 💬 Feedback and suggestions

Feel free to open an issue or submit a pull request.

## 📞 Contact & Support

- **GitHub Issues**: For bug reports and feature requests

---

<p align="center">
  Made with 💖 by the EnvZilla team
</p>
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
