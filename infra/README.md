# Deployment

## Docker (local or cloud VM)
```bash
docker compose -f infra/docker-compose.yml up --build
```

## Production checklist
- Replace `JWT_SECRET` with a strong secret from a vault.
- Enable TLS termination via reverse proxy (nginx/traefik).
- Configure persistent volumes for Postgres.
- Add observability (OpenTelemetry + Grafana).
