from pathlib import Path
from uuid import uuid4

from fastapi import HTTPException, UploadFile, status

from .config import get_settings


ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}
ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png"}


async def validate_upload(file: UploadFile) -> bytes:
    settings = get_settings()
    suffix = Path(file.filename or "").suffix.lower()

    if suffix not in ALLOWED_EXTENSIONS or file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Veuillez uploader uniquement une image.",
        )

    content = await file.read()
    max_size = settings.max_upload_size_mb * 1024 * 1024
    if len(content) > max_size:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"Image trop volumineuse. Taille maximale autorisée : {settings.max_upload_size_mb} MB.",
        )
    if not content:
        raise HTTPException(status_code=400, detail="Le fichier image est vide.")
    return content


def safe_image_name(filename: str | None) -> str:
    suffix = Path(filename or "image.png").suffix.lower()
    if suffix not in ALLOWED_EXTENSIONS:
        suffix = ".png"
    return f"{uuid4().hex}{suffix}"
