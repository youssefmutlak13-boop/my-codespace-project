# Architecture

## Goals
- Ultra-low-latency real-time chess with deterministic move validation.
- Secure, scalable multiplayer with anti-cheat defense-in-depth.
- Modular services to evolve into microservices without rewrite.

## High-level components
```
Client (React) <-> REST API (NestJS) <-> Postgres
                <-> WebSocket Gateway <-> Redis (pub/sub + cache)
                <-> Stockfish WASM (analysis + AI)
```

## Modules
### Core gameplay
- **Game Service**: authoritative game state, SAN/PGN, clocks, and draw rules.
- **Move Validation**: uses `chess.js` rules engine + server-side replay.
- **Anti-cheat**: heuristic detection (move-time correlation, engine-match %) + manual review queue.

### Multiplayer
- **Matchmaking**: queue by time control + rating bands; Glicko-2 updates after game.
- **Spectator**: pub/sub channels per game, throttled for performance.
- **Broadcasts**: tournament controllers publish featured games.

### Analysis & Training
- **Stockfish**: WASM-based analysis jobs (async) with depth/time limits.
- **Personalized plans**: trend analysis on mistakes by phase/opening.

### Social
- **Friends + chat**: WebSocket channels with rate limiting.
- **Clubs**: membership + team battles with scheduled events.

## Data flow (game move)
1. Client sends move via WebSocket.
2. Gateway authenticates + routes to Game Service.
3. Game Service validates, updates state, persists move, publishes event.
4. Spectators receive update; analysis queues updated FEN.

## Security & abuse prevention
- JWT + refresh rotation; signed session tokens for sockets.
- Rate limiting at API and gateway.
- Device fingerprinting to detect multi-accounting.
- Immutable game logs for audit.

## Scaling notes
- Horizontal scaling for API + gateway; Redis handles pub/sub.
- Postgres read replicas for analysis-heavy traffic.
- Scheduled jobs for daily puzzles and tournaments.

## Testing strategy
- Unit tests for move rules, rating updates, and anti-cheat.
- Integration tests for matchmaking and WebSockets.
- Load tests with simulated real-time games.
