from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from passlib.hash import pbkdf2_sha256
from datetime import datetime, timedelta
from jose import jwt
from typing import Optional
import os
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from token_utils import TokenData, verify_token
from db import get_session
from models import User, UserCreate, UserRead
from pydantic import BaseModel

# Define response models
class AuthResponse(BaseModel):
    user: UserRead
    token: str

class LoginRequest(BaseModel):
    email: str
    password: str

router = APIRouter()

# Secret key for JWT
SECRET_KEY = os.getenv("BETTER_AUTH_SECRET", "fallback_secret_key_for_development")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

def verify_password(plain_password, hashed_password):
    return pbkdf2_sha256.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pbkdf2_sha256.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

@router.post("/auth/register", response_model=AuthResponse)
def register(user: UserCreate, session: Session = Depends(get_session)):
    # Check if user already exists
    existing_user = session.exec(select(User).where(User.email == user.email)).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Hash the password
    hashed_password = get_password_hash(user.password)

    # Create new user
    db_user = User(
        email=user.email,
        password_hash=hashed_password
    )

    session.add(db_user)
    session.commit()
    session.refresh(db_user)

    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"user_id": db_user.id}, expires_delta=access_token_expires
    )

    # Return user data with token
    user_response = UserRead.model_validate(db_user)
    return {"user": user_response, "token": access_token}

@router.post("/auth/login", response_model=AuthResponse)
def login(login_request: LoginRequest, session: Session = Depends(get_session)):
    email = login_request.email
    password = login_request.password

    # Find user by email
    user = session.exec(select(User).where(User.email == email)).first()
    if not user or not verify_password(password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"user_id": user.id}, expires_delta=access_token_expires
    )

    # Return user data with token
    user_response = UserRead.model_validate(user)
    return {"user": user_response, "token": access_token}

@router.post("/auth/logout")
def logout():
    # Backend doesn't need to do anything for JWT logout
    # The token will simply expire or be invalidated on the client
    return {"message": "Logged out successfully"}

@router.get("/auth/profile", response_model=UserRead)
def get_profile(current_user: TokenData = Depends(verify_token), session: Session = Depends(get_session)):
    # Get user from database using the user_id from token
    user = session.exec(select(User).where(User.id == current_user.user_id)).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    user_response = UserRead.model_validate(user)
    return user_response