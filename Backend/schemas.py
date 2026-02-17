from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, Literal


# User Schemas
class CreateUserRequest(BaseModel):
    username: str
    email: EmailStr
    first_name: str
    last_name: str
    password: str
    role: Literal['user', 'admin', 'USER', 'ADMIN'] = 'user'


class UserLogin(BaseModel):
    email: str
    password: str


class UserRegister(BaseModel):
    email: EmailStr
    username: str
    first_name: str
    last_name: str
    password: str


class UserResponse(BaseModel):
    id: int
    email: str
    username: str
    first_name: str
    last_name: str
    role: str
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str


# Term Schemas
class TermCreate(BaseModel):
    name: str
    definition: str
    code_snippet: Optional[str] = None
    real_world_example: str
    category: str


class TermResponse(BaseModel):
    id: int
    name: str
    definition: str
    code_snippet: Optional[str] = None
    real_world_example: str
    category: str
    created_at: datetime

    class Config:
        from_attributes = True


# Game Attempt Schemas
class GameAttemptCreate(BaseModel):
    term_id: int
    user_answer: str


class GameAttemptResponse(BaseModel):
    id: int
    user_id: int
    term_id: int
    user_answer: str
    is_correct: bool
    attempted_at: datetime

    class Config:
        from_attributes = True


# User Progress Schemas
class UserProgressResponse(BaseModel):
    id: int
    user_id: int
    total_attempts: int
    correct_attempts: int
    score: float
    last_played: Optional[datetime]
    updated_at: datetime

    class Config:
        from_attributes = True


class GameQuestionResponse(BaseModel):
    id: int
    definition: str
    code_snippet: Optional[str]
    real_world_example: str
    category: str

    class Config:
        from_attributes = True


class GameAnswerRequest(BaseModel):
    user_answer: str


class GameAnswerResponse(BaseModel):
    is_correct: bool
    correct_term: str
    message: str
    score: float

    class Config:
        from_attributes = True


# Multiple Choice Question Schemas
class QuestionResponse(BaseModel):
    id: int
    term_id: int
    question_text: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    difficulty: str
    category: str = "General"

    class Config:
        from_attributes = True


class MCQAnswerRequest(BaseModel):
    user_answer: str  # 'A', 'B', 'C', or 'D'


class MCQAnswerResponse(BaseModel):
    is_correct: bool
    correct_option: str
    correct_explanation: str
    message: str
    score: float
    points_earned: int

    class Config:
        from_attributes = True


class QuestionCreate(BaseModel):
    term_id: int
    question_text: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_option: str
    difficulty: str = 'medium'

