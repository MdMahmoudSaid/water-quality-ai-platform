from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .auth import authenticate_user, create_access_token, get_current_user, hash_password
from .config import get_settings
from .database import get_db, init_db
from .models import Analysis, User
from .prediction_service import predict_microorganism
from .schemas import (
    AnalysisRead,
    PredictionResponse,
    StatsResponse,
    Token,
    UserCreate,
    UserLogin,
    UserRead,
)
from .utils import safe_image_name, validate_upload


settings = get_settings()

app = FastAPI(
    title="Water Quality AI Platform",
    description="Analyse intelligente de micro-organismes à partir d’images microscopiques avec ResNet50.",
    version="2.0.0",
)

allowed_origins = [origin.strip() for origin in settings.cors_origins.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=(
        r"^https?://"
        r"(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+)"
        r":5173$"
    ),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    init_db()


@app.get("/")
def root():
    return {
        "message": "Water Quality AI Platform API is running",
        "level": "Niveau 2 - prédiction du micro-organisme et interprétation scientifique prudente",
    }


@app.post("/auth/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register(payload: UserCreate, db: Session = Depends(get_db)):
    email = payload.email.lower()
    existing = db.query(User).filter(User.email == email).first()
    if existing:
        raise HTTPException(status_code=409, detail="Un compte existe déjà avec cet email.")

    user = User(
        full_name=payload.full_name.strip(),
        email=email,
        password_hash=hash_password(payload.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    return {"access_token": create_access_token(user.email), "user": user}


@app.post("/auth/login", response_model=Token)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = authenticate_user(db, payload.email.lower(), payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect.")
    return {"access_token": create_access_token(user.email), "user": user}


@app.get("/me", response_model=UserRead)
def me(current_user: User = Depends(get_current_user)):
    return current_user


@app.post("/predict", response_model=PredictionResponse)
async def predict(
    file: UploadFile = File(...),
    prompt: str | None = Form(None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    image_bytes = await validate_upload(file)
    result = predict_microorganism(image_bytes, prompt)

    analysis = Analysis(
        user_id=current_user.id,
        image_filename=safe_image_name(file.filename),
        predicted_class=result.get("predicted_class"),
        confidence=result.get("confidence"),
        risk_level=result.get("risk_level"),
        consumption_status=result.get("consumption_status"),
        recommendation=result.get("recommendation"),
        prompt=prompt,
        status=result["status"],
    )
    db.add(analysis)
    db.commit()

    return result


@app.get("/history", response_model=list[AnalysisRead])
def history(
    current_user: User = Depends(get_current_user), db: Session = Depends(get_db)
):
    return (
        db.query(Analysis)
        .filter(Analysis.user_id == current_user.id)
        .order_by(Analysis.created_at.desc())
        .limit(50)
        .all()
    )


@app.get("/stats", response_model=StatsResponse)
def stats(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    analyses = db.query(Analysis).filter(Analysis.user_id == current_user.id).all()

    def count_status(status_name: str) -> int:
        return sum(1 for item in analyses if item.status == status_name)

    return {
        "total_analyses": len(analyses),
        "accepted": count_status("accepted"),
        "uncertain": count_status("uncertain"),
        "low_confidence": count_status("low_confidence"),
        "high_risk": sum(1 for item in analyses if item.risk_level == "Élevé"),
        "medium_risk": sum(1 for item in analyses if item.risk_level == "Moyen"),
        "low_risk": sum(1 for item in analyses if item.risk_level == "Faible à moyen"),
    }
