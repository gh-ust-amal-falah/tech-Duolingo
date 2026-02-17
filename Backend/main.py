from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth, game, terms, users, admin
from database import engine, SessionLocal
import model

app = FastAPI(title="Tech_Duolingo_Backend")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
model.Base.metadata.create_all(bind=engine)

# Include routers
app.include_router(auth.router)
app.include_router(game.router)
app.include_router(terms.router)
app.include_router(admin.router)
app.include_router(users.router)

@app.get("/")
def root():
    return {"message": "Welcome to Tech Duolingo Backend"}


@app.get("/api/health")
def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "message": "Tech Duolingo Backend is running"
    }
#         db.close()