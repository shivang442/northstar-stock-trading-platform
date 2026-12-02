# Northstar — Stock Trading React Frontend

A React + Vite frontend built against the uploaded Spring Boot microservices project.

## Backend integration discovered in the source

The browser should call the API Gateway at `http://localhost:8080`, not individual services.

| Feature | Method | Gateway path | Authentication |
|---|---|---|---|
| Register | POST | `/api/v1/users/register` | Public |
| Login | POST | `/api/v1/users/login` | Public |
| Current user | GET | `/api/v1/users/me` | Bearer JWT |
| Add wallet funds | POST | `/api/v1/users/{userId}/funds/add?amount=...` | Bearer JWT |
| Stock list | GET | `/api/v1/market/stocks` | Bearer JWT |
| Stock quote | GET | `/api/v1/market/stocks/{symbol}` | Bearer JWT |
| Portfolio | GET | `/api/v1/portfolio/me` | Bearer JWT |
| Place order | POST | `/api/v1/orders` | Bearer JWT |
| My orders | GET | `/api/v1/orders/my-orders` | Bearer JWT |
| WebSocket | STOMP over SockJS | `/ws` | Gateway route is configured without JWT |

### Request/response contracts used

- Login request: `{ "email": "...", "password": "..." }`
- Registration request: `{ "firstName": "...", "lastName": "...", "email": "...", "password": "...", "initialDeposit": 10000 }`
- Order request: `{ "symbol": "RELIANCE", "type": "BUY", "quantity": 2 }`. The backend overwrites `userId` from the validated gateway header.
- Auth response includes `accessToken`, `refreshToken`, `userId`, `email`, `firstName`, `lastName`, and `walletBalance`.
- Portfolio response includes `holdings`, `totalInvested`, `currentValue`, `totalPnl`, `totalPnlPercent`, and `isProfit`.
- WebSocket topics: `/topic/prices/{SYMBOL}`. Backend publishes `StockPrice` objects via STOMP/SockJS.

## Run

1. Install Node.js 18+ (Node 20 LTS recommended).
2. Copy `.env.example` to `.env` and adjust the gateway URL if needed.
3. Install and run:

```bash
npm install
npm run dev
```

4. Open the Vite URL (normally `http://localhost:5173`).
5. Start the backend services and dependencies, then register/login through the UI.

## Notes / backend items to verify

1. **CORS:** the API Gateway allows `http://localhost:5173` and `http://localhost:5174` with `Authorization` and `Content-Type` headers and `GET, POST, PUT, PATCH, DELETE, OPTIONS` methods. OPTIONS preflight requests bypass JWT authentication; protected endpoints still require a valid JWT. Configure WebSocket/SockJS allowed origins separately as appropriate; the current WebSocket config uses `*`.
2. **Simulated market prices:** `MarketDataService` explicitly describes a random-walk simulation and updates prices every 2 seconds. The UI labels these as simulated; they are not live NSE/BSE prices.
3. **Chart history:** the supplied market controller exposes current stock list and individual quotes, but no OHLC/time-series history endpoint. The UI therefore does not invent historical candles. The mini trend visual is decorative, not historical trading data.
4. **Order types:** the supplied `OrderRequest` accepts only `symbol`, `type` (`BUY`/`SELL`) and `quantity`. This frontend submits those exact fields. No limit-price order support is assumed.
5. **Refresh tokens:** the auth response includes a refresh token, but the inspected user controller does not expose a refresh endpoint. The frontend uses the access token and signs out on a 401 rather than inventing a refresh flow.
6. **Wallet funding:** the account page exposes the existing `funds/add` endpoint for development/demo use. It is not a payment integration.
7. **Portfolio update timing:** holdings are updated from Kafka `order.executed` events, so portfolio values may take a moment to reflect a newly executed order.

## Project structure

- `src/services/api.js` — Axios client and exact backend endpoint wrappers
- `src/context/AuthContext.jsx` — JWT session and user state
- `src/hooks/useMarketSocket.js` — STOMP/SockJS market subscriptions
- `src/pages/` — login, registration, overview, markets, portfolio, orders, account
- `src/components/` — sidebar, top bar, chart visual, order ticket

## Security

Access tokens are stored in `localStorage` for this demo implementation. For a production deployment, consider secure HttpOnly cookies, a refresh-token lifecycle, stricter CORS, HTTPS/WSS, CSRF strategy, and server-side rate limiting. Never commit secrets or production credentials to the frontend.
