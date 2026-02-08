# Ultimate Chess Platform

Production-ready, full-stack blueprint for a modern chess platform (React + NestJS + Postgres + Redis + WebSockets).

## Step-by-step build order
1. **Architecture** – system design, modules, data flow, security, and scaling strategies. See `docs/architecture.md`.
2. **Backend** – NestJS API, WebSocket gateway, auth, anti-cheat, game logic, and persistence. See `backend/`.
3. **Frontend** – React UI, chessboard, game room, analysis, and social features. See `frontend/`.
4. **Deployment** – Docker + compose + CI/CD guidance. See `infra/`.

## Repository layout
- `docs/` – architecture, APIs, and operational docs
- `backend/` – NestJS backend with modules, schemas, and tests
- `frontend/` – React + TypeScript UI
- `infra/` – Docker and deployment assets

## Quick start (local dev)
```bash
docker compose -f infra/docker-compose.yml up --build
```

## Key docs
- Architecture and design decisions: `docs/architecture.md`
- Database schema: `backend/db/schema.sql`
- REST + WebSocket API: `docs/api.md`
- Security notes: `docs/security.md`
