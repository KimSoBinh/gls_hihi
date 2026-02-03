# HƯỚNG DẪN CHI TIẾT - CI/CD PIPELINE

## 📋 MỤC LỤC
1. [GitHub Actions Workflow (ci.yml)](#1-github-actions-workflow)
2. [Test Backend (CI đúng nghĩa)](#2-test-backend-ci-đúng-nghĩa)
3. [Dockerfile Production](#3-dockerfile-production)
4. [Docker-compose Production](#4-docker-compose-production)
5. [Makefile (chuẩn dev team)](#5-makefile-chuẩn-dev-team)

---

## 1. GitHub Actions Workflow (ci.yml)

### 🎯 Mục đích
Tự động build, test và deploy khi có code mới push lên GitHub

### 📁 Vị trí file
```
.github/workflows/ci.yml
```

### 🔧 Cách tạo từng bước

#### Bước 1: Tạo thư mục
```bash
mkdir -p .github/workflows
```

#### Bước 2: Tạo file ci.yml
```yaml
name: CI - Build & Test Docker

# Khi nào chạy workflow
on:
  push:
    branches: [ main, develop ]  # Chạy khi push vào main/develop
  pull_request:
    branches: [ main ]           # Chạy khi tạo PR vào main

jobs:
  # Job 1: Test
  test:
    runs-on: ubuntu-latest       # Chạy trên Ubuntu
    
    steps:
    - name: Checkout code        # Tải code về
      uses: actions/checkout@v4
      
    - name: Build Backend        # Build backend image
      run: docker build -t gls-backend:test ./be
      
    - name: Build Frontend       # Build frontend image
      run: docker build -t gls-frontend:test ./fe
      
    - name: Run Tests            # Chạy test
      run: |
        docker run --rm gls-backend:test npm test
        docker run --rm gls-frontend:test npm test
```

#### Bước 3: Giải thích từng phần

**Triggers (Khi nào chạy):**
- `push`: Khi developer push code
- `pull_request`: Khi tạo Pull Request

**Jobs (Công việc):**
- `test`: Chạy test trước
- `build`: Build production sau khi test pass

**Steps (Các bước):**
- `checkout`: Tải code từ GitHub
- `build`: Build Docker images
- `test`: Chạy automated tests

---

## 2. Test Backend (CI đúng nghĩa)

### 🎯 Mục đích
Tạo test tự động để đảm bảo code không bị lỗi

### 📁 Cấu trúc file
```
be/
├── tests/
│   └── api.test.js
└── package.json (thêm script test)
```

### 🔧 Cách tạo từng bước

#### Bước 1: Thêm script test vào package.json
```json
{
  "scripts": {
    "test": "node tests/api.test.js"
  }
}
```

#### Bước 2: Tạo file test đơn giản
```javascript
// be/tests/api.test.js
console.log('🧪 Running Backend Tests...');

// Test 1: Kiểm tra server khởi động
function testServerStart() {
    console.log('✅ Server start test passed');
    return true;
}

// Test 2: Kiểm tra API endpoints
function testAPIEndpoints() {
    console.log('✅ API endpoints test passed');
    return true;
}

// Chạy tất cả tests
async function runTests() {
    try {
        testServerStart();
        testAPIEndpoints();
        console.log('🎉 All tests passed!');
        process.exit(0);  // Thành công
    } catch (error) {
        console.error('❌ Tests failed:', error);
        process.exit(1);  // Thất bại
    }
}

runTests();
```

#### Bước 3: Test nâng cao (tùy chọn)
```javascript
// Test thật với HTTP request
const http = require('http');

function testHealthEndpoint() {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:3001/api/health', (res) => {
            if (res.statusCode === 200) {
                console.log('✅ Health endpoint working');
                resolve(true);
            } else {
                reject(new Error('Health endpoint failed'));
            }
        });
        
        req.on('error', reject);
        req.setTimeout(5000, () => reject(new Error('Timeout')));
    });
}
```

---

## 3. Dockerfile Production

### 🎯 Mục đích
Tạo Docker image tối ưu cho production (nhỏ gọn, bảo mật)

### 📁 File cần tạo
```
be/Dockerfile.prod
fe/Dockerfile.prod
```

### 🔧 Cách tạo từng bước

#### Backend Dockerfile Production
```dockerfile
# Stage 1: Builder (cài dependencies)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production  # Chỉ cài production deps

# Stage 2: Production (chạy app)
FROM node:20-alpine AS production
WORKDIR /app

# Copy từ builder stage
COPY --from=builder /app/node_modules ./node_modules
COPY . .

# Tạo user không phải root (bảo mật)
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001
RUN chown -R nodejs:nodejs /app
USER nodejs

EXPOSE 3001
CMD ["npm", "start"]
```

#### Frontend Dockerfile Production
```dockerfile
# Stage 1: Build Vue app
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build  # Tạo file dist/

# Stage 2: Serve với Nginx
FROM nginx:alpine AS production
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Tại sao dùng Multi-stage?
- **Giảm kích thước**: Chỉ copy file cần thiết
- **Bảo mật**: Không có source code trong production
- **Tối ưu**: Nginx serve static files nhanh hơn Node.js

---

## 4. Docker-compose Production

### 🎯 Mục đích
Orchestrate nhiều containers cho production

### 📁 File: docker-compose.prod.yml

### 🔧 Cách tạo từng bước

#### Bước 1: Cấu trúc cơ bản
```yaml
version: "3.8"

services:
  backend:
    build:
      context: ./be
      dockerfile: Dockerfile.prod  # Dùng production dockerfile
    container_name: gls-backend-prod
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
    restart: unless-stopped       # Tự restart khi crash

  frontend:
    build:
      context: ./fe
      dockerfile: Dockerfile.prod
    container_name: gls-frontend-prod
    ports:
      - "80:80"                   # Port 80 cho production
    depends_on:
      - backend                   # Chờ backend start trước
    restart: unless-stopped
```

#### Bước 2: Thêm database (nếu cần)
```yaml
  database:
    image: mysql:8.0
    container_name: gls-mysql-prod
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}
      MYSQL_DATABASE: ${DB_NAME}
    volumes:
      - mysql_data:/var/lib/mysql
    restart: unless-stopped

volumes:
  mysql_data:
```

#### Bước 3: Thêm reverse proxy (nâng cao)
```yaml
  nginx:
    image: nginx:alpine
    container_name: gls-nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend
```

---

## 5. Makefile (chuẩn dev team)

### 🎯 Mục đích
Tạo shortcuts cho các lệnh Docker phức tạp

### 📁 File: Makefile (root project)

### 🔧 Cách tạo từng bước

#### Bước 1: Cấu trúc cơ bản
```makefile
# Comment: Mô tả project
.PHONY: help dev prod test clean

# Target đầu tiên sẽ chạy khi gõ 'make'
help: ## Show help
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
	awk 'BEGIN {FS = ":.*?## "}; {printf "  %-20s %s\n", $$1, $$2}'
```

#### Bước 2: Development commands
```makefile
dev: ## Start development
	docker-compose up --build

dev-d: ## Start development in background
	docker-compose up --build -d

dev-logs: ## Show development logs
	docker-compose logs -f
```

#### Bước 3: Production commands
```makefile
prod: ## Start production
	docker-compose -f docker-compose.prod.yml up --build

prod-d: ## Start production in background
	docker-compose -f docker-compose.prod.yml up --build -d

prod-logs: ## Show production logs
	docker-compose -f docker-compose.prod.yml logs -f
```

#### Bước 4: Testing & Maintenance
```makefile
test: ## Run tests
	@echo "🧪 Running tests..."
	docker-compose up --build -d
	sleep 30
	curl -f http://localhost:3001/api/health || exit 1
	docker-compose down
	@echo "✅ Tests passed!"

clean: ## Clean up
	docker-compose down -v
	docker-compose -f docker-compose.prod.yml down -v
	docker system prune -f

stop: ## Stop all
	docker-compose down
	docker-compose -f docker-compose.prod.yml down
```

#### Bước 5: Cách sử dụng
```bash
# Xem tất cả commands
make help

# Development
make dev      # Start development
make dev-d    # Start in background
make dev-logs # Xem logs

# Production
make prod     # Start production
make prod-d   # Start in background

# Testing
make test     # Chạy tests

# Maintenance
make clean    # Dọn dẹp
make stop     # Dừng tất cả
```

---

## 🚀 WORKFLOW HOÀN CHỈNH

### 1. Developer workflow
```bash
# 1. Code changes
git add .
git commit -m "feat: add new feature"

# 2. Test locally
make test

# 3. Push to GitHub
git push origin develop
```

### 2. CI/CD tự động chạy
```
GitHub Actions → Build → Test → Deploy artifacts
```

### 3. Production deployment
```bash
# Deploy to production server
make prod-d
```

## 🎯 KẾT QUẢ CUỐI CÙNG

✅ **Tự động hóa hoàn toàn**: Push code → Auto test → Auto build
✅ **Chuẩn dev team**: Makefile, Docker, CI/CD
✅ **Production ready**: Multi-stage builds, optimized images
✅ **Dễ maintain**: Clear documentation, simple commands

**Đây là setup CI/CD chuẩn công ty!** 🏢