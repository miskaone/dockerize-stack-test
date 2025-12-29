"""
Database Initialization Script
Run this to create tables and seed initial data
"""
from backend.database.session import engine, Base
from backend.models.models import User, Task
from backend.database.session import SessionLocal
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def init_db():
    """Initialize database with tables and seed data"""
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        # Check if we already have users
        existing_user = db.query(User).first()
        if existing_user:
            print("Database already initialized!")
            return
        
        # Create demo user
        print("Creating demo user...")
        demo_user = User(
            email="demo@example.com",
            username="demo",
            hashed_password=pwd_context.hash("demo123")
        )
        db.add(demo_user)
        db.commit()
        db.refresh(demo_user)
        
        # Create demo tasks
        print("Creating demo tasks...")
        tasks = [
            Task(
                title="Complete project documentation",
                description="Write comprehensive docs for the API",
                priority="high",
                user_id=demo_user.id
            ),
            Task(
                title="Review pull requests",
                description="Check and merge pending PRs",
                priority="medium",
                user_id=demo_user.id
            ),
            Task(
                title="Update dependencies",
                description="Update all npm and pip packages",
                priority="low",
                completed=True,
                user_id=demo_user.id
            ),
        ]
        
        for task in tasks:
            db.add(task)
        
        db.commit()
        print("Database initialized successfully!")
        print(f"Demo user created: demo@example.com / demo123")
        
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
