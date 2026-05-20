from datetime import datetime
from typing import Dict, Optional

from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserRead(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserRead


class PredictionResponse(BaseModel):
    status: str
    message: Optional[str] = None
    predicted_class: Optional[str] = None
    confidence: Optional[float] = None
    probabilities: Dict[str, float] = {}
    scientific_answer: Optional[str] = None
    short_description: Optional[str] = None
    scientific_indication: Optional[str] = None
    risk_level: Optional[str] = None
    risk_color: Optional[str] = None
    potability_status: Optional[str] = None
    consumption_status: Optional[str] = None
    scientific_description: Optional[str] = None
    water_quality_interpretation: Optional[str] = None
    recommendation: Optional[str] = None
    user_prompt_answer: Optional[str] = None
    scientific_warning: str


class AnalysisRead(BaseModel):
    id: int
    image_filename: Optional[str]
    predicted_class: Optional[str]
    confidence: Optional[float]
    risk_level: Optional[str]
    consumption_status: Optional[str]
    recommendation: Optional[str]
    prompt: Optional[str]
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class StatsResponse(BaseModel):
    total_analyses: int
    accepted: int
    uncertain: int
    low_confidence: int
    high_risk: int
    medium_risk: int
    low_risk: int
