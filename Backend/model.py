import enum
from datetime import datetime
from database import Base
from sqlalchemy import Column, Float, Integer, String, Text, Enum as SqlEnum, DateTime, ForeignKey, Boolean

# Users table
class Users(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, nullable=False)
    username = Column(String, unique=True, nullable=False)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default='user', nullable=False)  # 'user' or 'admin'
    created_at = Column(DateTime, default=datetime.utcnow)


# Terms table - stores technical terms with definitions and examples
class Terms(Base):
    __tablename__ = 'terms'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    definition = Column(Text, nullable=False)
    code_snippet = Column(Text, nullable=True)
    real_world_example = Column(Text, nullable=False)
    category = Column(String, nullable=False)  # API, Database, Frontend, etc.
    created_at = Column(DateTime, default=datetime.utcnow)


# Game Attempts table - tracks each game attempt by user
class GameAttempts(Base):
    __tablename__ = 'game_attempts'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    term_id = Column(Integer, ForeignKey('terms.id'), nullable=False)
    user_answer = Column(String, nullable=False)
    is_correct = Column(Boolean, nullable=False)
    attempted_at = Column(DateTime, default=datetime.utcnow)


# User Progress table - tracks user's overall progress
class UserProgress(Base):
    __tablename__ = 'user_progress'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), unique=True, nullable=False)
    total_attempts = Column(Integer, default=0)
    correct_attempts = Column(Integer, default=0)
    score = Column(Float, default=0.0)
    last_played = Column(DateTime, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


# Questions table - stores MCQ for each term
class Questions(Base):
    __tablename__ = 'questions'

    id = Column(Integer, primary_key=True, index=True)
    term_id = Column(Integer, ForeignKey('terms.id'), nullable=False)
    question_text = Column(Text, nullable=False)
    option_a = Column(String, nullable=False)
    option_b = Column(String, nullable=False)
    option_c = Column(String, nullable=False)
    option_d = Column(String, nullable=False)
    correct_option = Column(String, nullable=False)  # 'A', 'B', 'C', or 'D'
    difficulty = Column(String, default='medium')  # easy, medium, hard
    created_at = Column(DateTime, default=datetime.utcnow)


# Question Attempts table - tracks MCQ attempts by user
class QuestionAttempts(Base):
    __tablename__ = 'question_attempts'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    question_id = Column(Integer, ForeignKey('questions.id'), nullable=False)
    user_answer = Column(String, nullable=False)  # 'A', 'B', 'C', or 'D'
    is_correct = Column(Boolean, nullable=False)
    attempted_at = Column(DateTime, default=datetime.utcnow)
