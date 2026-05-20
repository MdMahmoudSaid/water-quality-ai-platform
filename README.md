# Water Quality AI Platform

Application web académique pour l’analyse intelligente de la qualité de l’eau à partir d’images microscopiques.

Le système utilise un modèle Deep Learning entraîné avec Transfer Learning ResNet50 (`best_resnet_model.h5`) pour classifier 8 micro-organismes :

1. Amoeba
2. Euglena
3. Hydra
4. Paramecium
5. Rod bacteria
6. Spherical bacteria
7. Spiral bacteria
8. Yeast

## Architecture

```text
water-quality-ai-platform/
  backend/
    app/
      main.py
      model_loader.py
      prediction_service.py
      water_analysis_rules.py
      database.py
      models.py
      schemas.py
      auth.py
      utils.py
    best_resnet_model.h5
    requirements.txt
    .env.example
  frontend/
    src/
      App.jsx
      main.jsx
      services/api.js
      components/
      pages/
    package.json
```

## Backend FastAPI

Fonctionnalités :

- Chargement du modèle Keras `best_resnet_model.h5`.
- Prétraitement ResNet50 : image RGB, resize `128x128`, `preprocess_input`.
- Endpoint protégé `POST /predict` avec upload image et prompt optionnel.
- Détection d’image hors sujet : type invalide, confiance `< 60 %`, ou écart top1/top2 `< 10 %`.
- Gestion de l’incertitude entre `60 %` et `70 %`.
- Règles scientifiques Niveau 2 pour risque, consommation et recommandation.
- Authentification JWT avec mots de passe hashés bcrypt.
- Base SQLite avec tables `users` et `analyses`.

Endpoints :

- `POST /auth/register`
- `POST /auth/login`
- `GET /me`
- `POST /predict`
- `GET /history`
- `GET /stats`

## Frontend React

Technologies :

- React + Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React
- Recharts

Pages :

- Home
- Login
- Register
- Dashboard
- Analyze
- History
- About

## Installation

### Backend

```bash
cd water-quality-ai-platform/backend
python3.11 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python -m uvicorn app.main:app --reload
```

API locale :

```text
http://127.0.0.1:8000
```

Documentation interactive :

```text
http://127.0.0.1:8000/docs
```

### Frontend

```bash
cd water-quality-ai-platform/frontend
npm install
npm run dev
```

Interface locale :

```text
http://localhost:5173
```

## Choix scientifique Niveau 2

Le Niveau 2 est utilisé parce que le dataset actuel contient des images de micro-organismes, mais ne contient pas de labels directs “eau potable” ou “eau non potable”.

Le modèle ResNet50 peut donc détecter un micro-organisme visible et fournir un score de confiance, mais il ne peut pas confirmer officiellement la potabilité de l’eau. La potabilité réelle dépend aussi de paramètres comme le pH, la turbidité, les nitrates, les coliformes, E. coli, les métaux lourds et d’autres analyses réglementaires.

L’application adopte donc une approche prudente :

- prédiction du micro-organisme ;
- score de confiance ;
- rejet des images non fiables ;
- statut incertain lorsque la confiance est moyenne ;
- règles scientifiques indicatives de risque ;
- recommandation de traitement ou d’analyse complémentaire ;
- avertissement indiquant que l’analyse ne remplace pas un laboratoire.

La plateforme est ainsi présentée comme un outil d’aide à la décision et non comme un système officiel de diagnostic de potabilité.

## Avertissement affiché par le système

> Cette analyse est une indication basée sur une image microscopique. Elle ne remplace pas une analyse officielle de laboratoire pour confirmer la potabilité de l’eau.

## Sécurité

- JWT obligatoire pour `/predict`, `/history`, `/stats`, `/me`.
- Hash bcrypt pour les mots de passe.
- Validation image côté frontend et backend.
- Taille maximale : 5 MB.
- Formats acceptés : JPG, JPEG, PNG.
- CORS limité au frontend local par défaut.
- Aucun LLM externe requis.

## Note modèle

Le fichier `best_resnet_model.h5` est utilisé tel quel. Il n’est ni modifié, ni réentraîné.
