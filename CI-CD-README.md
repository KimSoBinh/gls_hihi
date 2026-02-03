# CI/CD Pipeline - GLS Holdings Dashboard

## 🚀 GitHub Actions Workflow

### Workflow Triggers
- **Push** to `main` or `develop` branches
- **Pull Request** to `main` branch

### Pipeline Stages

#### 1. **Test Stage**
- Build Docker images for both frontend and backend
- Run automated tests
- Test Docker Compose configuration
- Health check endpoints

#### 2. **Build Stage**
- Build production-ready Docker images
- Export images as artifacts
- Upload to GitHub Actions artifacts

## 📋 Available Commands

```bash
# Development
make dev          # Start development environment
make dev-d        # Start development in background

# Production
make prod         # Start production environment
make prod-d       # Start production in background

# Testing
make test         # Run full test suite

# Maintenance
make logs         # View logs
make clean        # Clean up containers
make stop         # Stop all containers
```

## 🐳 Docker Images

### Development
- **Backend**: `gls-backend:latest`
- **Frontend**: `gls-frontend:latest`

### Production
- **Backend**: Multi-stage build with security optimizations
- **Frontend**: Nginx-served static files

## 🔧 Local Testing

```bash
# Test the CI pipeline locally
make test

# Check if containers are healthy
docker ps
docker-compose logs
```

## 📊 Pipeline Status

[![CI](https://github.com/YOUR_USERNAME/gls-dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/gls-dashboard/actions/workflows/ci.yml)

## 🛠️ Troubleshooting

### Common Issues

1. **Docker daemon not running**
   ```bash
   # Start Colima (macOS)
   colima start
   ```

2. **Port conflicts**
   ```bash
   # Check what's using the ports
   lsof -i :3001
   lsof -i :5173
   ```

3. **Build failures**
   ```bash
   # Clean and rebuild
   make clean
   make dev
   ```

## 🔄 Deployment Flow

```
Developer Push → GitHub Actions → Build & Test → Artifacts → Deploy
```

1. Developer pushes code to GitHub
2. GitHub Actions triggers CI pipeline
3. Pipeline builds and tests Docker images
4. If tests pass, artifacts are created
5. Ready for deployment to staging/production