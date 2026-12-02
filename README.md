# Northstar Stock Trading Platform

A full-stack microservices stock trading platform featuring real-time market updates over WebSockets, JWT-authenticated APIs, AI-powered trade fraud detection, and a modern React trading terminal.

## Project Structure

```text
.
├── Stock backend/
│   ├── api-gateway/           # Spring Cloud Gateway + JWT authentication filter
│   ├── user-service/          # User registration, login, JWT issuance, wallet management
│   ├── market-data-service/   # Simulated market prices, Redis caching, STOMP WebSocket feed
│   ├── order-service/         # Order placement & execution with AI fraud check
│   ├── portfolio-service/     # Holdings & portfolio valuation
│   ├── notification-service/  # Kafka consumer for trade notifications
│   ├── ai-service/            # FastAPI service using Anthropic Claude for fraud detection
│   ├── postman/               # Postman environment & collection assets
│   └── docker-compose.yml     # MySQL, Redis, and Kafka (KRaft) infrastructure
└── stock-trading-frontend/    # React + Vite trading UI
```

## Prerequisites

- **Java 17+** & **Maven** (for Spring Boot microservices)
- **Python 3.10+** (for `ai-service`)
- **Node.js 18+** & **npm** (for `stock-trading-frontend`)
- **Docker & Docker Compose** (for MySQL, Redis, and Kafka)

## Environment Configuration

### Backend (`Stock backend/.env.example`)

Copy `Stock backend/.env.example` to `Stock backend/.env` (gitignored) and set your local values, or export these variables in your shell before starting the services:

- `JWT_SECRET` — Base64-encoded 256-bit secret shared by `api-gateway` and `user-service`
- `DB_USERNAME` / `DB_PASSWORD` — MySQL credentials used by `user-service`, `order-service`, and `portfolio-service`
- `MYSQL_ROOT_PASSWORD` — MySQL root password for `docker-compose.yml`
- `ANTHROPIC_API_KEY` — API key for `ai-service` (falls back to `ALLOW` if unavailable)

### Frontend (`stock-trading-frontend/.env.example`)

Copy `stock-trading-frontend/.env.example` to `stock-trading-frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_WS_BASE_URL=http://localhost:8080/ws
```

## Running Locally

1. **Start infrastructure (MySQL, Redis, Kafka):**
   ```bash
   cd "Stock backend"
   docker compose up -d
   ```

2. **Start Spring Boot microservices:**
   With `JWT_SECRET`, `DB_USERNAME`, and `DB_PASSWORD` exported in your environment, run each Maven service (`user-service`, `market-data-service`, `order-service`, `portfolio-service`, `notification-service`, `api-gateway`):
   ```bash
   mvn spring-boot:run
   ```

3. **Start AI Fraud Detection Service:**
   ```bash
   cd "Stock backend/ai-service"
   pip install -r requirements.txt
   uvicorn main:app --host 0.0.0.0 --port 8086 --reload
   ```

4. **Start Frontend:**
   ```bash
   cd stock-trading-frontend
   npm install
   npm run dev
   ```
