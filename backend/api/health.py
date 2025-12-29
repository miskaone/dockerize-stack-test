"""
Health Check Endpoints
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from redis import Redis
from backend.database.session import get_db
from backend.core.config import settings

router = APIRouter()

@router.get("/health")
async def health_check(db: Session = Depends(get_db)):
    """Check API, database, and Redis health"""
    
    health_status = {
        "status": "healthy",
        "api": "ok",
        "database": "unknown",
        "redis": "unknown"
    }
    
    # Check database
    try:
        db.execute("SELECT 1")
        health_status["database"] = "ok"
    except Exception as e:
        health_status["status"] = "degraded"
        health_status["database"] = f"error: {str(e)}"
    
    # Check Redis
    try:
        redis_client = Redis.from_url(settings.REDIS_URL, decode_responses=True)
        redis_client.ping()
        health_status["redis"] = "ok"
    except Exception as e:
        health_status["status"] = "degraded"
        health_status["redis"] = f"error: {str(e)}"
    
    return health_status
