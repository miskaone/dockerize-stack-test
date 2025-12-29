# Task Manager Application

A full-stack task management application built with FastAPI (backend) and React (frontend).

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database interactions
- **PostgreSQL** - Primary database
- **Redis** - Caching layer
- **Alembic** - Database migrations
- **Pydantic** - Data validation

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Axios** - HTTP client

## Project Structure

```
test-dockerize-project/
├── backend/
│   ├── api/           # API endpoints
│   ├── models/        # Database models
│   ├── database/      # Database configuration
│   ├── core/          # Core settings
│   └── main.py        # Application entry point
├── frontend/
│   ├── src/
│   │   ├── App.jsx    # Main React component
│   │   └── main.jsx   # Entry point
│   ├── package.json
│   └── vite.config.js
└── pyproject.toml     # Python dependencies (uv)
```

## Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 15+
- Redis 7+
- uv (Python package manager)

## Setup

### 1. Clone and Setup Virtual Environment

```bash
cd test-dockerize-project

# Create virtual environment with uv
uv venv

# Activate virtual environment
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
uv pip install -e .
```

### 2. Setup Database

```bash
# Start PostgreSQL (example using Docker)
docker run -d \
  --name taskmanager-postgres \
  -e POSTGRES_USER=taskuser \
  -e POSTGRES_PASSWORD=taskpass \
  -e POSTGRES_DB=taskmanager \
  -p 5432:5432 \
  postgres:15

# Start Redis
docker run -d \
  --name taskmanager-redis \
  -p 6379:6379 \
  redis:7-alpine
```

### 3. Environment Variables

```bash
cp .env.example .env
# Edit .env with your configuration
```

### 4. Run Database Migrations

```bash
cd backend
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
```

### 5. Start Backend

```bash
# From project root
uvicorn backend.main:app --reload --port 8000
```

The API will be available at http://localhost:8000
API Documentation at http://localhost:8000/docs

### 6. Start Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

The frontend will be available at http://localhost:3000

## API Endpoints

### Health
- `GET /api/health` - System health check

### Users
- `GET /api/users/` - List all users
- `GET /api/users/{id}` - Get specific user
- `POST /api/users/` - Create new user

### Tasks
- `GET /api/tasks/` - List all tasks
- `GET /api/tasks/{id}` - Get specific task
- `POST /api/tasks/` - Create new task
- `PATCH /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

## Development

### Backend Testing
```bash
pytest backend/tests/
```

### Frontend Build
```bash
cd frontend
npm run build
```

## Docker Support

**TODO**: This project needs Docker configuration!

Required:
- Dockerfile for backend
- Dockerfile for frontend
- docker-compose.yaml orchestrating all services
- Multi-stage builds for optimization
- Health checks
- Proper networking between containers

## License

MIT
