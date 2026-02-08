# Security Notes

- All moves are validated server-side; clients are untrusted.
- JWTs use rotation; refresh tokens are hashed in DB.
- WebSocket sessions are short-lived and revalidated.
- Rate limiting applies to auth, matchmaking, and chat.
- Anti-cheat heuristics flag suspicious patterns to manual review.
