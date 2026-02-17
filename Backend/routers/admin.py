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

@router.post("/admin/add_term", response_model=schemas.TermResponse, status_code=status.HTTP_201_CREATED)
def create_term(term: schemas.TermCreate, admin: admin_dependency, db: db_dependency):
    """
    Create a new term (Admin only)
    """
    if admin is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')
    
    # Check if term already exists
    existing_term = db.query(model.Terms).filter(
        model.Terms.name == term.name
    ).first()
    if existing_term:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Term with this name already exists"
        )
    
    new_term = model.Terms(
        name=term.name,
        definition=term.definition,
        code_snippet=term.code_snippet,
        real_world_example=term.real_world_example,
        category=term.category
    )
    db.add(new_term)
    db.commit()
    db.refresh(new_term)
    
    return new_term

@router.post("/admin/add_term/sub_topics", response_model=schemas.TermResponse, status_code=status.HTTP_201_CREATED)
def create_term_with_subtopics(term: schemas.TermCreate, admin: admin_dependency, db: db_dependency):
    """
    Create a new term with subtopics (Admin only)
    """
    if admin is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')

    # Check if term already exists
    existing_term = db.query(model.Terms).filter(
        model.Terms.name == term.name
    ).first()
    if existing_term:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Term with this name already exists"
        )

    new_term = model.Terms(
        name=term.name,
        definition=term.definition,
        code_snippet=term.code_snippet,
        real_world_example=term.real_world_example,
        category=term.category
    )
    db.add(new_term)
    db.commit()
    db.refresh(new_term)

    return new_term

@router.delete("/admin/delete_term/{term_id}", status_code=status.HTTP_200_OK)
def delete_term(term_id: int, admin: admin_dependency, db: db_dependency):
    """
    Delete a term by ID (Admin only)
    """
    if admin is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')

    term = db.query(model.Terms).filter(model.Terms.id == term_id).first()
    if not term:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Term not found"
        )

    db.delete(term)
    db.commit()

    return {"message": f"Term with ID {term_id} deleted successfully"}


# ==================== MCQ Questions Management ====================

@router.post("/admin/add_question", response_model=schemas.QuestionResponse, status_code=status.HTTP_201_CREATED)
def create_question(question: schemas.QuestionCreate, admin: admin_dependency, db: db_dependency):
    """
    Add a multiple choice question for a term (Admin only)
    """
    if admin is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')
    
    # Verify term exists
    term = db.query(model.Terms).filter(model.Terms.id == question.term_id).first()
    if not term:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Term not found"
        )
    
    # Validate correct_option
    if question.correct_option.upper() not in ['A', 'B', 'C', 'D']:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="correct_option must be A, B, C, or D"
        )
    
    new_question = model.Questions(
        term_id=question.term_id,
        question_text=question.question_text,
        option_a=question.option_a,
        option_b=question.option_b,
        option_c=question.option_c,
        option_d=question.option_d,
        correct_option=question.correct_option.upper(),
        difficulty=question.difficulty
    )
    
    db.add(new_question)
    db.commit()
    db.refresh(new_question)
    
    return new_question


@router.post("/admin/seed_questions", status_code=status.HTTP_201_CREATED)
def seed_default_questions(admin: admin_dependency, db: db_dependency):
    """
    Seed default MCQ questions for Docker, JWT, and API (Admin only)
    Creates 3-4 questions for each term with 4 options each
    """
    if admin is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')
    
    # Define default questions for each term
    questions_data = [
        # Docker Questions
        {
            "term_name": "Docker",
            "questions": [
                {
                    "question_text": "What is Docker primarily used for?",
                    "option_a": "Version control",
                    "option_b": "Containerization of applications",
                    "option_c": "Database management",
                    "option_d": "Web hosting",
                    "correct_option": "B",
                    "difficulty": "easy"
                },
                {
                    "question_text": "Which file is used to define a Docker image?",
                    "option_a": "docker.yml",
                    "option_b": "Dockerfile",
                    "option_c": "container.json",
                    "option_d": "docker-compose.yaml",
                    "correct_option": "B",
                    "difficulty": "easy"
                },
                {
                    "question_text": "What is a Docker container?",
                    "option_a": "A lightweight, standalone, executable package",
                    "option_b": "A physical machine",
                    "option_c": "A programming language",
                    "option_d": "A version control system",
                    "correct_option": "A",
                    "difficulty": "medium"
                },
                {
                    "question_text": "Which command is used to run a Docker container?",
                    "option_a": "docker start",
                    "option_b": "docker build",
                    "option_c": "docker run",
                    "option_d": "docker create",
                    "correct_option": "C",
                    "difficulty": "easy"
                }
            ]
        },
        # JWT Questions
        {
            "term_name": "JWT",
            "questions": [
                {
                    "question_text": "What does JWT stand for?",
                    "option_a": "Java Web Technology",
                    "option_b": "JSON Web Token",
                    "option_c": "JavaScript Web Transfer",
                    "option_d": "Java Web Token",
                    "correct_option": "B",
                    "difficulty": "easy"
                },
                {
                    "question_text": "How many parts does a JWT token have?",
                    "option_a": "2 parts",
                    "option_b": "3 parts",
                    "option_c": "4 parts",
                    "option_d": "5 parts",
                    "correct_option": "B",
                    "difficulty": "medium"
                },
                {
                    "question_text": "Which of the following is a part of JWT?",
                    "option_a": "Header, Payload, Signature",
                    "option_b": "Username, Password, Token",
                    "option_c": "Request, Response, Body",
                    "option_d": "Encode, Decode, Encrypt",
                    "correct_option": "A",
                    "difficulty": "easy"
                },
                {
                    "question_text": "What is JWT primarily used for?",
                    "option_a": "Database storage",
                    "option_b": "Authentication and authorization",
                    "option_c": "File compression",
                    "option_d": "Image processing",
                    "correct_option": "B",
                    "difficulty": "medium"
                }
            ]
        },
        # API Questions
        {
            "term_name": "API",
            "questions": [
                {
                    "question_text": "What does API stand for?",
                    "option_a": "Application Programming Interface",
                    "option_b": "Advanced Programming Integration",
                    "option_c": "Application Protocol Integration",
                    "option_d": "Automated Programming Interface",
                    "correct_option": "A",
                    "difficulty": "easy"
                },
                {
                    "question_text": "Which HTTP method is used to retrieve data from a server?",
                    "option_a": "POST",
                    "option_b": "PUT",
                    "option_c": "GET",
                    "option_d": "DELETE",
                    "correct_option": "C",
                    "difficulty": "easy"
                },
                {
                    "question_text": "What is the purpose of an API?",
                    "option_a": "To store user passwords",
                    "option_b": "To allow communication between different software",
                    "option_c": "To design user interfaces",
                    "option_d": "To compile code",
                    "correct_option": "B",
                    "difficulty": "medium"
                },
                {
                    "question_text": "Which HTTP status code indicates success?",
                    "option_a": "400",
                    "option_b": "404",
                    "option_c": "200",
                    "option_d": "500",
                    "correct_option": "C",
                    "difficulty": "medium"
                }
            ]
        }
    ]
    
    created_count = 0
    skipped_count = 0
    
    for term_data in questions_data:
        # Find term by name
        term = db.query(model.Terms).filter(
            model.Terms.name == term_data["term_name"]
        ).first()
        
        if not term:
            continue  # Skip if term doesn't exist
        
        # Check existing questions count
        existing_questions = db.query(model.Questions).filter(
            model.Questions.term_id == term.id
        ).count()
        
        if existing_questions > 0:
            skipped_count += existing_questions
            continue  # Skip if questions already exist
        
        # Add questions for this term
        for q in term_data["questions"]:
            new_question = model.Questions(
                term_id=term.id,
                question_text=q["question_text"],
                option_a=q["option_a"],
                option_b=q["option_b"],
                option_c=q["option_c"],
                option_d=q["option_d"],
                correct_option=q["correct_option"],
                difficulty=q["difficulty"]
            )
            db.add(new_question)
            created_count += 1
    
    db.commit()
    
    return {
        "message": "Questions seeded successfully",
        "created": created_count,
        "skipped": skipped_count
    }