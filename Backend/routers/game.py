from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import SessionLocal
import model
import schemas
from random import randint, choice
from routers.auth import get_current_user

router = APIRouter(prefix="/api/game", tags=["game"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[dict, Depends(get_current_user)]


@router.get("/random", response_model=schemas.GameQuestionResponse)
def get_random_term(db: db_dependency):
    """
    Get a random term for the game
    Returns term without the name (definition, code_snippet, real_world_example)
    """
    # Get all terms count
    terms_count = db.query(model.Terms).count()
    
    if terms_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No terms available for the game"
        )
    
    # Get random term
    random_id = randint(1, terms_count)
    term = db.query(model.Terms).filter(model.Terms.id == random_id).first()
    
    # If the random ID doesn't exist, get any available term
    if not term:
        term = db.query(model.Terms).first()
    
    return {
        "id": term.id,
        "definition": term.definition,
        "code_snippet": term.code_snippet,
        "real_world_example": term.real_world_example,
        "category": term.category
    }


@router.post("/submit", response_model=schemas.GameAnswerResponse)
def submit_game_answer(
    user: user_dependency,
    term_id: int,
    answer: schemas.GameAnswerRequest,
    db: db_dependency
):
    """
    Submit answer for a term and check if correct
    """
    if user is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')
    
    # Get the term
    term = db.query(model.Terms).filter(model.Terms.id == term_id).first()
    
    if not term:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Term not found"
        )
    
    # Check if answer is correct (case-insensitive)
    is_correct = answer.user_answer.lower().strip() == term.name.lower().strip()
    
    # Create game attempt record
    game_attempt = model.GameAttempts(
        user_id=user.get('id'),
        term_id=term_id,
        user_answer=answer.user_answer,
        is_correct=is_correct
    )
    
    db.add(game_attempt)
    db.commit()
    
    # Update user progress
    user_progress = db.query(model.UserProgress).filter(
        model.UserProgress.user_id == user.get('id')
    ).first()
    
    if user_progress:
        user_progress.total_attempts += 1
        if is_correct:
            user_progress.correct_attempts += 1
        
        # Calculate score: (correct_attempts / total_attempts) * 100
        user_progress.score = (user_progress.correct_attempts / user_progress.total_attempts) * 100
        user_progress.last_played = game_attempt.attempted_at
        
        db.commit()
    
    message = "Correct! Well done!" if is_correct else f"Incorrect. The correct term is: {term.name}"
    
    return {
        "is_correct": is_correct,
        "correct_term": term.name,
        "message": message,
        "score": user_progress.score if user_progress else 0.0
    }


# ==================== MCQ Game Endpoints ====================

@router.get("/questions/term/{term_id}", response_model=List[schemas.QuestionResponse])
def get_questions_by_term(term_id: int, db: db_dependency):
    """
    Get all MCQ questions for a specific term (API, JWT, Docker, etc.)
    """
    term = db.query(model.Terms).filter(model.Terms.id == term_id).first()
    
    if not term:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Term not found"
        )
    
    questions = db.query(model.Questions).filter(
        model.Questions.term_id == term_id
    ).all()
    
    if not questions:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"No questions available for term: {term.name}"
        )
    
    return questions


@router.get("/question/random", response_model=schemas.QuestionResponse)
def get_random_question(db: db_dependency):
    """
    Get a random MCQ question from any term
    """
    questions_count = db.query(model.Questions).count()
    
    if questions_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No questions available for the game"
        )
    
    # Get random question
    random_id = randint(1, questions_count)
    question = db.query(model.Questions).filter(model.Questions.id == random_id).first()
    
    # If the random ID doesn't exist, get any available question
    if not question:
        question = db.query(model.Questions).first()
    
    # Get the term to include category
    term = db.query(model.Terms).filter(model.Terms.id == question.term_id).first()
    
    response = {
        "id": question.id,
        "term_id": question.term_id,
        "question_text": question.question_text,
        "option_a": question.option_a,
        "option_b": question.option_b,
        "option_c": question.option_c,
        "option_d": question.option_d,
        "difficulty": question.difficulty,
        "category": term.category if term else "General"
    }
    
    return response


@router.post("/answer/submit", response_model=schemas.MCQAnswerResponse)
def submit_mcq_answer(
    user: user_dependency,
    question_id: int,
    answer: schemas.MCQAnswerRequest,
    db: db_dependency
):
    """
    Submit MCQ answer and update score
    Points: 10 points per correct answer
    """
    if user is None:
        raise HTTPException(status_code=401, detail='Authentication Failed')
    
    # Validate answer format
    if answer.user_answer.upper() not in ['A', 'B', 'C', 'D']:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Answer must be A, B, C, or D"
        )
    
    # Get the question
    question = db.query(model.Questions).filter(model.Questions.id == question_id).first()
    
    if not question:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Question not found"
        )
    
    # Check if answer is correct (case-insensitive)
    user_answer = answer.user_answer.upper()
    correct_option = question.correct_option.upper()
    is_correct = user_answer == correct_option
    
    # Points based on difficulty
    difficulty_points = {
        'easy': 10,
        'medium': 15,
        'hard': 20
    }
    points_earned = difficulty_points.get(question.difficulty, 10) if is_correct else 0
    
    # Create question attempt record
    question_attempt = model.QuestionAttempts(
        user_id=user.get('id'),
        question_id=question_id,
        user_answer=user_answer,
        is_correct=is_correct
    )
    
    db.add(question_attempt)
    db.commit()
    
    # Update user progress
    user_progress = db.query(model.UserProgress).filter(
        model.UserProgress.user_id == user.get('id')
    ).first()
    
    if user_progress:
        user_progress.total_attempts += 1
        if is_correct:
            user_progress.correct_attempts += 1
        
        # Calculate score: (correct_attempts / total_attempts) * 100
        user_progress.score = (user_progress.correct_attempts / user_progress.total_attempts) * 100
        user_progress.last_played = question_attempt.attempted_at
        
        db.commit()
    
    # Get correct answer explanation
    option_map = {'A': question.option_a, 'B': question.option_b, 'C': question.option_c, 'D': question.option_d}
    correct_explanation = option_map.get(correct_option, "")
    
    message = f"Correct! You earned {points_earned} points!" if is_correct else f"Incorrect. The correct answer is {correct_option}: {correct_explanation}"
    
    return {
        "is_correct": is_correct,
        "correct_option": correct_option,
        "correct_explanation": correct_explanation,
        "message": message,
        "score": user_progress.score if user_progress else 0.0,
        "points_earned": points_earned
    }

