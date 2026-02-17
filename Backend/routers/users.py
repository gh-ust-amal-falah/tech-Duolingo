from typing import Annotated, List
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException, status
from model import Users, GameAttempts, Terms, UserProgress
from database import SessionLocal
from routers.auth import get_current_user, bcrypt_context
from schemas import ChangePasswordRequest

router = APIRouter(
    prefix='/api/user',
    tags=['user']
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[dict, Depends(get_current_user)]


@router.get('/', status_code=status.HTTP_200_OK)
async def get_user(user: user_dependency, db: db_dependency):
    """Get current user information"""
    if user is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')

    user_model = db.query(Users).filter(Users.id == user.get('id')).first()
    if not user_model:
        raise HTTPException(status_code=404, detail='User not found')
    
    return {
        "id": user_model.id,
        "username": user_model.username,
        "email": user_model.email,
        "first_name": user_model.first_name,
        "last_name": user_model.last_name,
        "role": user_model.role,
        "created_at": user_model.created_at
    }


@router.put('/change-password', status_code=status.HTTP_200_OK)
async def change_password(
    user: user_dependency,
    db: db_dependency,
    password_data: ChangePasswordRequest
):
    """Change user password"""
    if user is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')

    user_model = db.query(Users).filter(Users.id == user.get('id')).first()
    if not user_model:
        raise HTTPException(status_code=404, detail='User not found')

    if not bcrypt_context.verify(password_data.current_password, user_model.hashed_password):
        raise HTTPException(status_code=401, detail='Current password is incorrect')

    user_model.hashed_password = bcrypt_context.hash(password_data.new_password)
    db.add(user_model)
    db.commit()
    
    return {"message": "Password changed successfully"}


@router.get("/progress", status_code=status.HTTP_200_OK)
async def get_user_progress(user: user_dependency, db: db_dependency):
    """Get user's learning progress"""
    if user is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')

    progress = db.query(UserProgress).filter(UserProgress.user_id == user.get('id')).first()
    if not progress:
        raise HTTPException(status_code=404, detail='User progress not found')
    
    return {
        "id": progress.id,
        "user_id": progress.user_id,
        "total_attempts": progress.total_attempts,
        "correct_attempts": progress.correct_attempts,
        "score": progress.score,
        "last_played": progress.last_played,
        "updated_at": progress.updated_at
    }


@router.get("/attempts", status_code=status.HTTP_200_OK)
async def get_user_attempts(user: user_dependency, db: db_dependency):
    """Get all game attempts for current user"""
    if user is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')

    attempts = db.query(GameAttempts).filter(GameAttempts.user_id == user.get('id')).all()
    if not attempts:
        raise HTTPException(status_code=404, detail='No game attempts found')
    
    result = []
    for attempt in attempts:
        term = db.query(Terms).filter(Terms.id == attempt.term_id).first()
        result.append({
            "id": attempt.id,
            "term_id": attempt.term_id,
            "term_name": term.name if term else "Unknown",
            "user_answer": attempt.user_answer,
            "is_correct": attempt.is_correct,
            "attempted_at": attempt.attempted_at
        })
    
    return result


@router.get("/attempts/recent", status_code=status.HTTP_200_OK)
async def get_recent_user_attempts(user: user_dependency, db: db_dependency, limit: int = 10):
    """Get recent game attempts for current user"""
    if user is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')

    attempts = db.query(GameAttempts).filter(
        GameAttempts.user_id == user.get('id')
    ).order_by(GameAttempts.attempted_at.desc()).limit(limit).all()
    
    if not attempts:
        raise HTTPException(status_code=404, detail='No recent game attempts found')
    
    result = []
    for attempt in attempts:
        term = db.query(Terms).filter(Terms.id == attempt.term_id).first()
        result.append({
            "id": attempt.id,
            "term_id": attempt.term_id,
            "term_name": term.name if term else "Unknown",
            "user_answer": attempt.user_answer,
            "is_correct": attempt.is_correct,
            "attempted_at": attempt.attempted_at
        })
    
    return result


@router.get("/stats", status_code=status.HTTP_200_OK)
async def get_user_stats(user: user_dependency, db: db_dependency):
    """Get detailed user statistics"""
    if user is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')

    user_model = db.query(Users).filter(Users.id == user.get('id')).first()
    if not user_model:
        raise HTTPException(status_code=404, detail='User not found')

    progress = db.query(UserProgress).filter(
        UserProgress.user_id == user.get('id')
    ).first()

    attempts = db.query(GameAttempts).filter(
        GameAttempts.user_id == user.get('id')
    ).all()

    # Get category-wise performance
    category_stats = {}
    for attempt in attempts:
        term = db.query(Terms).filter(Terms.id == attempt.term_id).first()
        if term:
            if term.category not in category_stats:
                category_stats[term.category] = {"correct": 0, "total": 0}
            category_stats[term.category]["total"] += 1
            if attempt.is_correct:
                category_stats[term.category]["correct"] += 1

    return {
        "user_id": user.get('id'),
        "username": user_model.username,
        "email": user_model.email,
        "total_attempts": progress.total_attempts if progress else 0,
        "correct_attempts": progress.correct_attempts if progress else 0,
        "overall_score": progress.score if progress else 0.0,
        "accuracy_percentage": progress.score if progress else 0.0,
        "last_played": progress.last_played if progress else None,
        "category_performance": category_stats
    }
