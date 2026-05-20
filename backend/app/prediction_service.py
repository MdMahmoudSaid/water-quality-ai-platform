import io

import numpy as np
from fastapi import HTTPException
from PIL import Image, UnidentifiedImageError
from tensorflow.keras.applications.resnet50 import preprocess_input

from .model_loader import CLASS_NAMES, get_model
from .water_analysis_rules import analyze_water_risk


def preprocess_image(image_bytes: bytes) -> np.ndarray:
    try:
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    except UnidentifiedImageError as exc:
        raise HTTPException(
            status_code=400,
            detail="Le fichier envoyé n’est pas une image valide.",
        ) from exc

    image = image.resize((128, 128))
    image_array = np.asarray(image, dtype=np.float32)
    image_array = np.expand_dims(image_array, axis=0)
    return preprocess_input(image_array)


def build_prompt_answer(predicted_class: str | None, confidence: float | None, analysis: dict) -> str:
    scientific_answer = analysis["scientific_answer"].rstrip(".")

    return (
        f"{scientific_answer} avec une confiance de {confidence:.1f} %. "
        f"{analysis['short_description']} "
        f"{analysis['scientific_indication']} "
        f"Niveau de risque indicatif : {analysis['risk_level']}. "
        f"Conclusion sur l’eau : {analysis['potability_status']} "
        f"Recommandation : {analysis['recommendation']} "
        f"Avertissement scientifique : {analysis['scientific_warning']}"
    )


def predict_microorganism(image_bytes: bytes, prompt: str | None = None) -> dict:
    model = get_model()
    batch = preprocess_image(image_bytes)
    raw_prediction = model.predict(batch, verbose=0)[0]
    probabilities_array = raw_prediction * 100

    predicted_index = int(np.argmax(probabilities_array))
    predicted_class = CLASS_NAMES[predicted_index]
    confidence = round(float(probabilities_array[predicted_index]), 2)
    probabilities = {
        class_name: round(float(probabilities_array[index]), 2)
        for index, class_name in enumerate(CLASS_NAMES)
    }

    analysis = analyze_water_risk(predicted_class, confidence, probabilities)
    response = {
        "status": analysis["status"],
        "message": analysis["message"],
        "predicted_class": predicted_class,
        "confidence": confidence,
        "probabilities": probabilities,
        "scientific_answer": analysis["scientific_answer"],
        "short_description": analysis["short_description"],
        "scientific_indication": analysis["scientific_indication"],
        "risk_level": analysis["risk_level"],
        "risk_color": analysis["risk_color"],
        "potability_status": analysis["potability_status"],
        "consumption_status": analysis["consumption_status"],
        "scientific_description": analysis["scientific_description"],
        "water_quality_interpretation": analysis["water_quality_interpretation"],
        "recommendation": analysis["recommendation"],
        "user_prompt_answer": build_prompt_answer(predicted_class, confidence, analysis),
        "scientific_warning": analysis["scientific_warning"],
    }

    if prompt:
        response["user_prompt_answer"] = (
            f"Votre question : « {prompt.strip()} »\n\n{response['user_prompt_answer']}"
        )
    return response
