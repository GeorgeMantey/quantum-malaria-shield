# Quantum Malaria Shield - Deployment Guide

## Overview

The Quantum Malaria Shield is a comprehensive AI-powered malaria detection and prevention system designed for Dubai International Airport. This deployment guide provides instructions for deploying the complete full-stack application.

## System Architecture

### Frontend Components
- **Next.js 15** with App Router and TypeScript
- **React 19** with modern hooks and components
- **Tailwind CSS 4** for responsive styling
- **Framer Motion** for animations and interactions
- **shadcn/ui** component library

### Backend Services
- **Next.js API Routes** for serverless functions
- **ZAI Web Dev SDK** for AI integration
- **Prisma ORM** with SQLite database
- **WebSocket** for real-time communication
- **Socket.IO** for live updates

### Key Features
1. **Quantum Disease Predictor** - Advanced outbreak forecasting
2. **AI Health Screener** - Real-time symptom detection
3. **Admin Dashboard** - Live threat intelligence
4. **Mobile App** - Traveler and staff mobile interface

## Prerequisites

### System Requirements
- Node.js 18+ 
- npm or yarn
- 4GB RAM minimum
- 2GB disk space

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="file:./dev.db"

# AI Configuration
ZAI_API_KEY="your_zai_api_key_here"

# Application
NEXTAUTH_SECRET="your_nextauth_secret_here"
NEXTAUTH_URL="http://localhost:3000"

# WebSocket
SOCKET_PORT="3001"
```

## Installation Steps

### 1. Clone the Repository
```bash
git clone <repository-url>
cd quantum-malaria-shield
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Database
```bash
# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# (Optional) Run migrations in production
npx prisma migrate deploy
```

### 4. Build the Application
```bash
# Build for production
npm run build

# Build static assets
npm run export
```

### 5. Start the Application
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Configure environment variables in Vercel dashboard
   - Deploy automatically on push

3. **Environment Variables in Vercel**
   ```
   DATABASE_URL=postgresql://user:password@host:port/database
   ZAI_API_KEY=your_api_key
   NEXTAUTH_SECRET=your_secret
   NEXTAUTH_URL=https://your-app.vercel.app
   ```

### Option 2: Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine

   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production

   COPY . .
   RUN npm run build

   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Create docker-compose.yml**
   ```yaml
   version: '3.8'
   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - DATABASE_URL=file:./prod.db
         - ZAI_API_KEY=${ZAI_API_KEY}
         - NEXTAUTH_SECRET=${NEXTAUTH_SECRET}
       volumes:
         - ./data:/app/data
   ```

3. **Deploy with Docker**
   ```bash
   docker-compose up -d
   ```

### Option 3: AWS Deployment

1. **Using AWS Amplify**
   ```bash
   # Install Amplify CLI
   npm install -g @aws-amplify/cli

   # Initialize Amplify
   amplify init

   # Add hosting
   amplify add hosting

   # Deploy
   amplify publish
   ```

2. **Using AWS ECS**
   - Build Docker image
   - Push to ECR
   - Deploy to ECS cluster
   - Configure load balancer and auto-scaling

## Database Setup

### Development (SQLite)
```bash
# SQLite is configured for development
# Database file: prisma/dev.db
```

### Production (PostgreSQL recommended)
```bash
# Update DATABASE_URL in .env.local
DATABASE_URL="postgresql://username:password@hostname:port/database"

# Run migrations
npx prisma migrate deploy

# Generate Prisma client
npx prisma generate
```

## Environment Configuration

### Development Environment
```bash
# .env.local
NODE_ENV=development
DATABASE_URL="file:./dev.db"
ZAI_API_KEY="dev_key"
NEXTAUTH_SECRET="dev_secret"
NEXTAUTH_URL="http://localhost:3000"
```

### Production Environment
```bash
# .env.production
NODE_ENV=production
DATABASE_URL="postgresql://user:pass@host:port/db"
ZAI_API_KEY="${ZAI_API_KEY}"
NEXTAUTH_SECRET="${NEXTAUTH_SECRET}"
NEXTAUTH_URL="https://your-domain.com"
```

## Security Considerations

### 1. Environment Variables
- Never commit sensitive keys to version control
- Use different keys for development and production
- Rotate API keys regularly

### 2. Database Security
- Use strong passwords for production database
- Enable SSL/TLS for database connections
- Regular database backups

### 3. Application Security
- Enable HTTPS in production
- Implement rate limiting
- Use CORS appropriately
- Validate all user inputs

### 4. AI API Security
- Monitor API usage and costs
- Implement request validation
- Use secure API key storage

## Monitoring and Logging

### Application Monitoring
```bash
# Add monitoring package
npm install @vercel/analytics

# Configure analytics in app/layout.tsx
import { Analytics } from '@vercel/analytics/react'
```

### Error Tracking
```bash
# Install error tracking
npm install @sentry/nextjs

# Configure Sentry in sentry.client.config.js
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "your-sentry-dsn",
});
```

### Logging
```javascript
// Configure logging in lib/logger.js
export const logger = {
  info: (message) => console.log(`[INFO] ${message}`),
  error: (message) => console.error(`[ERROR] ${message}`),
  debug: (message) => console.debug(`[DEBUG] ${message}`)
};
```

## Performance Optimization

### 1. Frontend Optimization
- Enable image optimization
- Implement code splitting
- Use caching strategies
- Optimize bundle size

### 2. Backend Optimization
- Implement database indexing
- Use connection pooling
- Enable response compression
- Cache frequently accessed data

### 3. Database Optimization
- Optimize database queries
- Use proper indexing
- Implement connection pooling
- Regular maintenance

## Testing

### Unit Testing
```bash
# Install testing dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# Run tests
npm test
```

### Integration Testing
```bash
# Install E2E testing
npm install --save-dev playwright

# Run E2E tests
npx playwright test
```

### Load Testing
```bash
# Install load testing tool
npm install --save-dev k6

# Run load tests
k6 run script.js
```

## Backup and Recovery

### Database Backups
```bash
# Create backup
sqlite3 dev.db ".backup backup.db"

# Restore backup
sqlite3 dev.db ".restore backup.db"
```

### Application Backups
```bash
# Backup entire application
tar -czf backup-$(date +%Y%m%d).tar.gz .

# Restore from backup
tar -xzf backup-20240115.tar.gz
```

## Troubleshooting

### Common Issues

1. **Build Errors**
   ```bash
   # Clear Next.js cache
   rm -rf .next
   npm run build
   ```

2. **Database Connection Issues**
   ```bash
   # Check database URL
   echo $DATABASE_URL
   
   # Test database connection
   npx prisma db pull
   ```

3. **API Issues**
   ```bash
   # Check API logs
   npm run dev
   
   # Test API endpoints
   curl http://localhost:3000/api/health
   ```

### Performance Issues
- Monitor memory usage
- Check database query performance
- Analyze bundle size
- Review network requests

## Support

For technical support and issues:
- Email: support@quantumshield.ae
- Emergency: +971-4-123-4567
- Documentation: https://docs.quantumshield.ae
- Status Page: https://status.quantumshield.ae

## Maintenance

### Regular Tasks
1. **Daily**: Monitor system health and performance
2. **Weekly**: Review logs and update dependencies
3. **Monthly**: Security updates and database optimization
4. **Quarterly**: Full system audit and performance review

### Updates and Upgrades
```bash
# Update dependencies
npm update

# Security updates
npm audit fix

# Database migrations
npx prisma migrate dev
```

This deployment guide provides comprehensive instructions for deploying the Quantum Malaria Shield system. For specific deployment scenarios or custom requirements, please contact the support team.