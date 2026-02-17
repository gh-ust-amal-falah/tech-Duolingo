from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import SessionLocal
import model
import schemas
from routers.auth import get_current_user, get_current_admin

router = APIRouter(prefix="/api/terms", tags=["terms"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[dict, Depends(get_current_user)]
admin_dependency = Annotated[dict, Depends(get_current_admin)]


@router.get("/", response_model=List[schemas.TermResponse])
def get_all_terms(db: db_dependency):
    """
    Get all available terms
    """
    terms = db.query(model.Terms).all()
    return terms


@router.get("/{term_id}", response_model=schemas.TermResponse)
def get_term_by_id(term_id: int, db: db_dependency):
    """
    Get a specific term by ID
    """
    term = db.query(model.Terms).filter(model.Terms.id == term_id).first()
    
    if not term:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Term not found"
        )
    
    return term


