#!/bin/bash

echo "Task Manager - Quick Start"
echo "============================"
echo ""

# Check if uv is installed
if ! command -v uv &> /dev/null; then
    echo "❌ uv is not installed. Install it first:"
    echo "   curl -LsSf https://astral.sh/uv/install.sh | sh"
    exit 1
fi

echo "✓ uv is installed"
echo ""

# Create virtual environment
echo "📦 Creating virtual environment with uv..."
uv venv

echo "✓ Virtual environment created"
echo ""

# Activate instructions
echo "🔧 Next steps:"
echo ""
echo "1. Activate the virtual environment:"
echo "   source .venv/bin/activate"
echo ""
echo "2. Install Python dependencies:"
echo "   uv pip install -e ."
echo ""
echo "3. Start PostgreSQL and Redis (with Docker):"
echo "   docker run -d --name taskmanager-postgres -e POSTGRES_USER=taskuser -e POSTGRES_PASSWORD=taskpass -e POSTGRES_DB=taskmanager -p 5432:5432 postgres:15"
echo "   docker run -d --name taskmanager-redis -p 6379:6379 redis:7-alpine"
echo ""
echo "4. Copy environment file:"
echo "   cp .env.example .env"
echo ""
echo "5. Initialize database:"
echo "   python backend/init_db.py"
echo ""
echo "6. Start the backend:"
echo "   uvicorn backend.main:app --reload --port 8000"
echo ""
echo "7. In a new terminal, start the frontend:"
echo "   cd frontend && npm install && npm run dev"
echo ""
echo "🎉 Then visit http://localhost:3000"
