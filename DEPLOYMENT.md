# DePIN Portal CI/CD Deployment Guide

## Overview

The $DLGH DePIN Portal implements a comprehensive CI/CD pipeline that automatically deploys when you connect 10+ devices and fund your Solana wallet with at least 200,000 $UPT tokens.

## Prerequisites

### Required Credentials
- **Cloudflare Account**: For hosting the application
- **Docker Hub Account**: For container publishing
- **GitHub Repository**: For CI/CD pipelines
- **Solana Wallet**: With minimum 200,000 $UPT tokens

### Software Requirements
- Docker & Docker Compose
- Node.js 18+ and npm
- Wrangler CLI (`npm install -g wrangler`)
- Cloudflare CLI (`npm install -g wrangler`)

## Deployment Flow

### Phase 1: Development (Local)
Run the application locally for testing and development.

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run with Docker locally
npm run docker:compose:up

# View logs
npm run docker:compose:logs
```

### Phase 2: Staging Deployment (Develop Branch)
Automatically triggered when pushing to `develop` branch.

1. **GitHub Actions** runs build and test pipeline
2. **Docker image** is built and pushed to Docker Hub
3. **Staging deployment** to Cloudflare Pages (staging environment)

### Phase 3: Production Deployment (Main Branch)
Automatically triggered when pushing to `main` branch AFTER wallet verification.

1. **Token Verification**: System checks wallet balance (200k $UPT minimum)
2. **Device Verification**: Confirms 10+ connected devices
3. **Full Deployment**: Application goes live on production domain

## Configuration Steps

### 1. Cloudflare Setup

```bash
# Install Wrangler
npm install -g wrangler

# Login to Cloudflare
wrangler auth login

# Update wrangler.toml with your domain
# Replace 'yourdomain.com' with your actual domain
```

### 2. Environment Variables

Create `.env.local` for local development:

```bash
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
NEXT_PUBLIC_WALLET_CHECK_ENABLED=true
NEXT_PUBLIC_MIN_UPT_TOKENS=200000
NEXT_PUBLIC_MIN_DEVICES=10
```

### 3. GitHub Secrets Configuration

In your GitHub repository settings, add these secrets:

```
CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
CLOUDFLARE_PROJECT_NAME=dlgh-depin
DOCKER_USERNAME=your_dockerhub_username
DOCKER_PASSWORD=your_dockerhub_password
SOLANA_WALLET_ADDRESS=your_solana_wallet_address
UPT_TOKEN_MINT_ADDRESS=your_upt_token_mint_address
```

## Wallet & Token Verification System

### Automatic Deployment Trigger

When you fund your Solana wallet with 200k+ $UPT tokens and connect 10+ devices, the system will automatically:

1. **Monitor Wallet Balance**: Real-time balance checking via Solana RPC
2. **Device Connection Tracking**: API endpoints for device registration
3. **Automated Deployment**: GitHub Actions deploys production version

### Wallet Integration Setup

The system integrates with:
- **Phantom Wallet**: Primary Solana wallet connection
- **MetaMask**: Ethereum-based wallet support
- **$UPT Token Verification**: Custom token balance checking
- **Device Registration**: Hardware connection tracking

## Docker Deployment Options

### Local Docker Development

```bash
# Build local image
npm run docker:build

# Run local container
npm run docker:run

# Or use Docker Compose (recommended)
npm run docker:compose:up
```

### Production Docker Deployment

```bash
# Pull production image
docker pull yourusername/dlgh-depin:latest

# Run production container
docker run -d -p 3000:3000 yourusername/dlgh-depin:latest
```

## Monitoring & Maintenance

### Health Checks

The application includes built-in health checks:
- `/api/health` - Application health status
- Container health checks via Docker
- Wallet balance monitoring
- Device connection status

### Logging

```bash
# View Docker container logs
docker logs dlgh-depin

# View Docker Compose logs
npm run docker:compose:logs

# GitHub Actions logs available in repository Actions tab
```

### Updating Deployments

```bash
# Manual deployment to staging
npm run deploy:staging

# Manual deployment to production
npm run deploy:prod

# Update Docker containers
npm run docker:compose:down
npm run docker:compose:up
```

## Security Considerations

### Token Security
- All API tokens stored as GitHub Secrets
- Environment variables properly configured
- No sensitive data in repository

### Network Security
- Cloudflare WAF protection
- Rate limiting on API endpoints
- SSL/TLS encryption mandatory

### Access Control
- Wallet-based authentication
- Token balance verification
- Device registration whitelist

## Troubleshooting

### Common Issues

1. **Build Failures**: Check Node.js version compatibility
2. **Deployment Timeouts**: Verify Cloudflare account limits
3. **Wallet Connection Issues**: Confirm RPC endpoints
4. **Docker Problems**: Check port availability and permissions

### Support

For deployment issues:
1. Check GitHub Actions logs
2. Review Docker container logs
3. Verify Cloudflare Pages status
4. Contact development team

## Cost Estimation

### Cloudflare Pages (Free Tier)
- 100 GB bandwidth/month
- 10,000 requests/day
- Custom domain support

### Docker Hub
- Free tier: Unlimited public repositories
- Free tier: 200 pulls/6 hours (authenticated)

### Additional Costs
- Custom domain registration (~$10-20/year)
- Solana RPC API calls (minimal)
- GitHub Actions (2000 minutes/month free)

## Production Readiness Checklist

- [ ] Wallet funded with 200k+ $UPT tokens
- [ ] 10+ devices connected to system
- [ ] Custom domain configured in Cloudflare
- [ ] SSL certificate installed
- [ ] Environment variables set
- [ ] GitHub Secrets configured
- [ ] Docker image tested locally
- [ ] Load testing completed
- [ ] Monitoring alerts configured

## Emergency Rollback

In case of production issues:

```bash
# Rollback to previous GitHub commit
git reset --hard HEAD~1
git push --force origin main

# Or rollback Docker image
docker pull yourusername/dlgh-depin:previous-tag
npm run docker:compose:down
npm run docker:compose:up
