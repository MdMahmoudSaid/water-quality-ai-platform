RISK_COLORS = {
    "Faible": "green",
    "Faible à moyen": "green",
    "Moyen": "orange",
    "Élevé": "red",
}


MICROORGANISM_KNOWLEDGE = {
    "Amoeba": {
        "scientific_answer": "Le micro-organisme détecté ici est Amoeba.",
        "short_description": "Amoeba est un organisme unicellulaire capable de se déplacer et de changer de forme.",
        "scientific_indication": "Sa présence dans l’eau indique une activité biologique. Elle ne signifie pas automatiquement que l’eau est dangereuse, mais elle montre que l’eau contient des organismes vivants.",
        "risk_level": "Moyen",
        "potability_status": "Potabilité non confirmée.",
        "recommendation": "Ne pas considérer l’eau comme directement potable sans traitement ou analyse microbiologique complémentaire.",
        "scientific_warning": "Cette conclusion est basée uniquement sur l’image et ne remplace pas une analyse officielle de laboratoire.",
    },
    "Euglena": {
        "scientific_answer": "Le micro-organisme détecté ici est Euglena.",
        "short_description": "Euglena est un micro-organisme aquatique souvent présent dans les milieux riches en matière organique.",
        "scientific_indication": "Sa présence peut indiquer un environnement aquatique biologiquement actif ou un déséquilibre écologique.",
        "risk_level": "Moyen",
        "potability_status": "Potabilité non confirmée.",
        "recommendation": "Un contrôle complémentaire de la qualité de l’eau est recommandé, surtout si l’eau est destinée à la consommation.",
        "scientific_warning": "L’image seule ne permet pas de confirmer la potabilité de l’eau.",
    },
    "Hydra": {
        "scientific_answer": "Le micro-organisme détecté ici est Hydra.",
        "short_description": "Hydra est un petit organisme aquatique vivant généralement dans des environnements d’eau douce.",
        "scientific_indication": "Sa présence indique un milieu biologiquement actif, mais elle n’est pas à elle seule un indicateur direct de contamination dangereuse.",
        "risk_level": "Faible à moyen",
        "potability_status": "Potabilité non confirmée.",
        "recommendation": "Faire une analyse complémentaire si l’eau est destinée à la consommation humaine.",
        "scientific_warning": "La potabilité dépend aussi de paramètres chimiques et microbiologiques non visibles dans l’image.",
    },
    "Paramecium": {
        "scientific_answer": "Le micro-organisme détecté ici est Paramecium.",
        "short_description": "Paramecium est un protozoaire unicellulaire fréquemment présent dans certains milieux aquatiques riches en micro-organismes.",
        "scientific_indication": "Sa présence indique une activité biologique dans l’eau. Cela peut être normal dans un milieu naturel, mais ce n’est pas suffisant pour conclure à la potabilité.",
        "risk_level": "Moyen",
        "potability_status": "Potabilité non confirmée.",
        "recommendation": "Ne pas consommer directement l’eau sans filtration, désinfection ou analyse laboratoire.",
        "scientific_warning": "Le modèle fournit une interprétation visuelle et ne remplace pas une analyse microbiologique officielle.",
    },
    "Rod bacteria": {
        "scientific_answer": "Le modèle a détecté Rod bacteria dans l’image microscopique fournie.",
        "short_description": "Rod bacteria désigne des bactéries de forme allongée, souvent appelées bactéries en bâtonnets.",
        "scientific_indication": "La présence de bactéries en bâtonnets dans l’eau peut indiquer une contamination microbiologique potentielle.",
        "risk_level": "Élevé",
        "potability_status": "Non recommandée à la consommation sans traitement ou analyse.",
        "recommendation": "Effectuer une désinfection, une filtration adaptée et une analyse microbiologique complète avant toute consommation.",
        "scientific_warning": "Cette prédiction ne permet pas d’identifier précisément l’espèce bactérienne. Une confirmation en laboratoire est nécessaire.",
    },
    "Spherical bacteria": {
        "scientific_answer": "Le modèle a détecté Spherical bacteria dans l’image microscopique fournie.",
        "short_description": "Spherical bacteria désigne des bactéries de forme sphérique, également appelées coques.",
        "scientific_indication": "La présence de bactéries sphériques peut signaler une contamination biologique potentielle.",
        "risk_level": "Élevé",
        "potability_status": "Non recommandée à la consommation sans analyse.",
        "recommendation": "Réaliser une analyse microbiologique complémentaire, notamment pour rechercher des indicateurs comme les coliformes ou E. coli.",
        "scientific_warning": "Le modèle détecte une forme bactérienne, mais il ne remplace pas un test officiel de potabilité.",
    },
    "Spiral bacteria": {
        "scientific_answer": "Le modèle a détecté Spiral bacteria dans l’image microscopique fournie.",
        "short_description": "Spiral bacteria désigne des bactéries de forme spiralée ou courbée.",
        "scientific_indication": "La présence de bactéries spiralées peut être un signe de contamination microbiologique potentielle.",
        "risk_level": "Élevé",
        "potability_status": "Non recommandée à la consommation sans traitement.",
        "recommendation": "Traiter l’eau et effectuer une analyse en laboratoire avant de l’utiliser comme eau potable.",
        "scientific_warning": "Le système fournit une indication visuelle du risque, mais pas un diagnostic microbiologique complet.",
    },
    "Yeast": {
        "scientific_answer": "Le micro-organisme détecté ici est Yeast.",
        "short_description": "Yeast correspond à des levures, qui sont des micro-organismes fongiques unicellulaires.",
        "scientific_indication": "La présence de levures peut indiquer une charge organique ou une contamination environnementale.",
        "risk_level": "Moyen",
        "potability_status": "Potabilité non confirmée.",
        "recommendation": "Contrôler la qualité microbiologique de l’eau avant consommation, surtout si elle provient d’une source non traitée.",
        "scientific_warning": "Cette réponse est une interprétation automatique basée sur l’image et ne remplace pas une analyse officielle.",
    },
}


def analyze_water_risk(predicted_class: str, confidence: float, probabilities: dict) -> dict:
    rule = MICROORGANISM_KNOWLEDGE.get(predicted_class, {})

    if confidence >= 70:
        status = "accepted"
        message = "Prédiction fiable."
    elif confidence >= 50:
        status = "uncertain"
        message = "Prédiction possible, mais la confiance est moyenne. Une image plus claire est recommandée."
    else:
        status = "low_confidence"
        message = "La confiance du modèle est faible. Le résultat doit être interprété avec prudence."

    risk_level = rule.get("risk_level", "Indéterminé")
    potability_status = rule.get("potability_status", "Potabilité non confirmée.")

    return {
        "status": status,
        "message": message,
        "scientific_answer": rule.get(
            "scientific_answer",
            f"Le modèle a détecté {predicted_class} dans l’image microscopique fournie.",
        ),
        "short_description": rule.get("short_description", ""),
        "scientific_indication": rule.get("scientific_indication", ""),
        "risk_level": risk_level,
        "risk_color": RISK_COLORS.get(risk_level, "gray"),
        "potability_status": potability_status,
        "consumption_status": potability_status,
        "scientific_description": rule.get("short_description", ""),
        "water_quality_interpretation": rule.get("scientific_indication", ""),
        "recommendation": rule.get(
            "recommendation",
            "Analyse complémentaire recommandée avant toute conclusion.",
        ),
        "scientific_warning": rule.get(
            "scientific_warning",
            "Cette conclusion est indicative et ne remplace pas une analyse officielle de laboratoire.",
        ),
    }
