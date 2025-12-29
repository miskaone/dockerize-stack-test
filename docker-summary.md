# Docker Configuration Summary

## Project Detection Results

| Component | Detected | Version |
|-----------|----------|---------|
| Backend Language | Python | >=3.11 (using 3.12) |
| Backend Framework | FastAPI | >=0.109.0 |
| Frontend Language | JavaScript/TypeScript | - |
| Frontend Framework | React + Vite | React 18, Vite 5 |
| Package Manager (Python) | uv | latest |
| Package Manager (Node) | npm | - |

## Service Dependencies Detected

| Dependency | Source | Docker Image |
|------------|--------|--------------|
| PostgreSQL | `psycopg2-binary`, `sqlalchemy` | `postgres:16-alpine` |
| Redis | `redis` package | `redis:7-alpine` |

## Sanity Check Results

| Check | Status | Notes |
|-------|--------|-------|
| `psycopg2-binary` | ✓ | Uses binary wheel, runtime needs `libpq5` |
| `passlib[bcrypt]` | ✓ | Added `libffi8` for cffi support |
| `python-jose[cryptography]` | ✓ | Added `libffi8`, uses libssl from base image |
| `curl` for healthchecks | ✓ | Added to backend image |
| Non-root user | ✓ | Both images run as user `app` (UID 1000) |

## Generated Files

| File | Purpose |
|------|---------|
| `backend/Dockerfile` | Multi-stage Python build with uv |
| `frontend/Dockerfile` | Multi-stage Node build, nginx runtime |
| `frontend/nginx.conf` | Nginx config with API proxy |
| `docker-compose.yaml` | Full stack orchestration |
| `.dockerignore` | Root-level ignore patterns |
| `backend/.dockerignore` | Backend-specific ignores |
| `frontend/.dockerignore` | Frontend-specific ignores |

## Services

| Service | Image | Ports | Purpose |
|---------|-------|-------|---------|
| `frontend` | Custom (nginx) | 3000:80 | React SPA with API proxy |
| `backend` | Custom (python:3.12-slim) | 8000:8000 | FastAPI REST API |
| `db` | postgres:16-alpine | 5432:5432 | PostgreSQL database |
| `redis` | redis:7-alpine | 6379:6379 | Redis cache/session store |

## Volumes

| Volume | Mount Point | Purpose |
|--------|-------------|---------|
| `postgres_data` | `/var/lib/postgresql/data` | PostgreSQL data persistence |
| `redis_data` | `/data` | Redis AOF persistence |

## Environment Variables

### Required for Production

| Variable | Default | Description |
|----------|---------|-------------|
| `POSTGRES_USER` | `taskuser` | Database username |
| `POSTGRES_PASSWORD` | `taskpass` | Database password |
| `POSTGRES_DB` | `taskmanager` | Database name |
| `SECRET_KEY` | `change-me-in-production` | JWT signing key |

### Optional

| Variable | Default | Description |
|----------|---------|-------------|
| `CORS_ORIGINS` | `http://localhost:3000,...` | Allowed CORS origins |
| `REDIS_HOST` | `redis` | Redis hostname (set by compose) |
| `REDIS_PORT` | `6379` | Redis port |

## Quick Start

### Development

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f

# Check service health
docker compose ps

# Stop services
docker compose down
```

### Production Build

```bash
# Build with production settings
docker compose build --no-cache

# Start in detached mode
docker compose up -d

# Scale backend (if needed)
docker compose up -d --scale backend=3
```

### Access Points

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |
| Health Check | http://localhost:8000/api/health |

## Architecture

```
                    ┌─────────────────┐
                    │   Frontend      │
                    │  (nginx:80)     │
                    │  Port: 3000     │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │    Backend      │
                    │ (FastAPI:8000)  │
                    │   Port: 8000    │
                    └───┬─────────┬───┘
                        │         │
           ┌────────────▼──┐  ┌───▼────────────┐
           │   PostgreSQL  │  │     Redis      │
           │   Port: 5432  │  │   Port: 6379   │
           └───────────────┘  └────────────────┘
```

## Notes

- Frontend proxies `/api` requests to the backend via nginx
- All services are on a shared bridge network (`app-network`)
- Health checks ensure proper startup order
- Volumes persist data across container restarts
- Images use non-root users for security
