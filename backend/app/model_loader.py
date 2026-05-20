from functools import lru_cache

from tensorflow.keras.models import load_model

from .config import get_settings


CLASS_NAMES = [
    "Amoeba",
    "Euglena",
    "Hydra",
    "Paramecium",
    "Rod bacteria",
    "Spherical bacteria",
    "Spiral bacteria",
    "Yeast",
]


@lru_cache(maxsize=1)
def get_model():
    settings = get_settings()
    return load_model(settings.model_path)
