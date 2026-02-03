# GLS Holdings Dashboard - Docker Commands

.PHONY: help dev prod test clean

help: ## Show this help message
	@echo "GLS Holdings Dashboard - Available Commands:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

dev: ## Start development environment
	docker-compose up --build

dev-d: ## Start development environment in background
	docker-compose up --build -d

prod: ## Start production environment
	docker-compose -f docker-compose.prod.yml up --build

prod-d: ## Start production environment in background
	docker-compose -f docker-compose.prod.yml up --build -d

test: ## Run tests
	docker-compose -f docker-compose.yml up --build -d
	sleep 30
	curl -f http://localhost:3001/api/health || exit 1
	curl -f http://localhost:5173 || exit 1
	docker-compose down
	@echo "✅ All tests passed!"

clean: ## Clean up containers and images
	docker-compose down -v
	docker-compose -f docker-compose.prod.yml down -v
	docker system prune -f

logs: ## Show logs
	docker-compose logs -f

logs-prod: ## Show production logs
	docker-compose -f docker-compose.prod.yml logs -f

stop: ## Stop all containers
	docker-compose down
	docker-compose -f docker-compose.prod.yml down