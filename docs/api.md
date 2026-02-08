# API Overview

## REST
### Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`

### Users
- `GET /users/me`
- `PATCH /users/me`
- `GET /users/:id/profile`

### Games
- `POST /games` (create vs AI or invite)
- `GET /games/:id`
- `GET /games/:id/pgn`
- `POST /games/:id/analysis`

### Puzzles
- `GET /puzzles/daily`
- `POST /puzzles/:id/attempt`

### Tournaments
- `GET /tournaments`
- `POST /tournaments`

## WebSocket
### Events
- `game.join`
- `game.move`
- `game.state`
- `game.resign`
- `game.draw.offer`
- `chat.message`
- `spectator.join`

### Authentication
Socket connections require a signed JWT in the connection query or auth header.
