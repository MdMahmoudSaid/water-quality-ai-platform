# 🔀 Configuration GitHub avec 2 Repos Séparés

Ce guide explique comment **créer deux dépôts GitHub séparés** pour le backend et le frontend.

---

## 🎯 Avantages

✅ **Meilleure organisation** - Chaque repo a sa responsabilité  
✅ **Déploiement indépendant** - Frontend et backend peuvent être déployés séparément  
✅ **Permissions d'équipe** - Contrôle granulaire d'accès  
✅ **CI/CD flexible** - Pipelines différentes pour chaque service  
✅ **Versions indépendantes** - Versionning sémantique par service  

---

# 1️⃣ Créer les deux repos GitHub

## Étape 1 : Crée le repo Backend

1. Va sur [github.com/new](https://github.com/new)
2. Remplace les informations :
   - **Repository name** : `water-quality-ai-backend`
   - **Description** : `FastAPI backend for Water Quality AI Platform`
   - **Visibility** : Public (ou Private)
   - **Ajoute .gitignore** : Python
   - **Ajoute License** : MIT

3. Clique **"Create repository"**

## Étape 2 : Crée le repo Frontend

1. Va sur [github.com/new](https://github.com/new)
2. Remplace les informations :
   - **Repository name** : `water-quality-ai-frontend`
   - **Description** : `React + Vite frontend for Water Quality AI Platform`
   - **Visibility** : Public (ou Private)
   - **Ajoute .gitignore** : Node
   - **Ajoute License** : MIT

3. Clique **"Create repository"**

---

# 2️⃣ Initialiser les repos localement

## Terminal 1 : Setup Backend

```bash
# Navigue au dossier backend
cd /Users/mohamed/Desktop/water-quality-ai-platform/backend

# Initialise Git
git init

# Ajoute le remote
git remote add origin https://github.com/TON_USERNAME/water-quality-ai-backend.git

# Ajoute tous les fichiers
git add .

# Commit initial
git commit -m "Initial commit: FastAPI backend with ResNet50 model"

# Push vers GitHub
git branch -M main
git push -u origin main
```

## Terminal 2 : Setup Frontend

```bash
# Navigue au dossier frontend
cd /Users/mohamed/Desktop/water-quality-ai-platform/frontend

# Initialise Git
git init

# Ajoute le remote
git remote add origin https://github.com/TON_USERNAME/water-quality-ai-frontend.git

# Ajoute tous les fichiers
git add .

# Commit initial
git commit -m "Initial commit: React + Vite frontend"

# Push vers GitHub
git branch -M main
git push -u origin main
```

---

# 3️⃣ Ajouter les fichiers de configuration

## A. Backend - Ajouter Procfile

Crée `backend/Procfile` :

```
web: uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

```bash
cd backend
git add Procfile
git commit -m "Add Procfile for Railway deployment"
git push
```

## B. Backend - Ajouter .gitignore

Crée `backend/.gitignore` :

```
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
venv/
ENV/
env/
.venv

# Database
*.db
water_quality.db

# Environment variables
.env
.env.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
```

```bash
cd backend
git add .gitignore
git commit -m "Add .gitignore for Python"
git push
```

## C. Frontend - Ajouter .gitignore

Crée `frontend/.gitignore` :

```
# Build
dist/
.next/
build/

# Dependencies
node_modules/
.pnp
.pnp.js

# Environment variables
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Misc
.cache/
.temp/
```

```bash
cd frontend
git add .gitignore
git commit -m "Add .gitignore for Node"
git push
```

---

# 4️⃣ Créer un repo "monorepo" (optionnel)

Si tu veux **garder les instructions de setup** dans un seul endroit :

## Crée un 3e repo : `water-quality-ai-platform`

1. Va sur [github.com/new](https://github.com/new)
2. Configure :
   - **Repository name** : `water-quality-ai-platform`
   - **Description** : `Water Quality AI Platform - Main documentation and guides`

3. Clique **"Create repository"**

## Ajoute le repo racine

```bash
cd /Users/mohamed/Desktop/water-quality-ai-platform

# Initialise Git
git init

# Ajoute le remote
git remote add origin https://github.com/TON_USERNAME/water-quality-ai-platform.git

# Ajoute fichiers de documentation
git add README.md INSTALL.md DEPLOYMENT.md GITHUB_SETUP.md

# Commit
git commit -m "Initial commit: Documentation and setup guides"

# Push
git branch -M main
git push -u origin main
```

---

# 5️⃣ Configuration pour les développeurs

## Un nouveau dev doit cloner les 2 repos :

```bash
# Crée un dossier pour le projet
mkdir water-quality-ai
cd water-quality-ai

# Clone le backend
git clone https://github.com/TON_USERNAME/water-quality-ai-backend.git backend

# Clone le frontend
git clone https://github.com/TON_USERNAME/water-quality-ai-frontend.git frontend

# Clone les instructions (optionnel)
git clone https://github.com/TON_USERNAME/water-quality-ai-platform.git docs
```

Ensuite, suivre le guide dans [docs/INSTALL.md](INSTALL.md)

---

# 6️⃣ Structure finales des repos

### Repo Backend
```
water-quality-ai-backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── auth.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── config.py
│   ├── utils.py
│   ├── model_loader.py
│   ├── prediction_service.py
│   └── water_analysis_rules.py
├── best_resnet_model.h5
├── requirements.txt
├── Procfile
├── .gitignore
├── .env.example
└── README.md
```

### Repo Frontend
```
water-quality-ai-frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── public/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── .gitignore
├── .env.example
└── README.md
```

### Repo Documentation (optionnel)
```
water-quality-ai-platform/
├── README.md
├── INSTALL.md
├── DEPLOYMENT.md
└── GITHUB_SETUP.md
```

---

# 7️⃣ Déploiement avec repos séparés

## Backend sur Railway

```bash
# Railway va cloner depuis GitHub automatiquement
# Configure :
- Root Directory: /
- Build Command: pip install -r requirements.txt
- Start Command: uvicorn app.main:app --host 0.0.0.0 --port $PORT

# Ajoute les variables d'env :
DATABASE_URL=sqlite:///./water_quality.db
JWT_SECRET_KEY=<clé-secrète>
CORS_ORIGINS=https://frontend-url.vercel.app,http://localhost:5173
```

## Frontend sur Vercel

```bash
# Vercel va cloner depuis GitHub automatiquement
# Configure :
- Repository: water-quality-ai-frontend
- Framework: Vite
- Build Command: npm run build
- Output Directory: dist

# Ajoute les variables d'env :
VITE_API_URL=https://backend-url.railway.app
```

---

# 8️⃣ Workflow Git pour les développeurs

### Pour travailler sur une nouvelle feature :

```bash
# Backend
cd backend
git checkout -b feature/nouvelle-fonctionnalite
# ... faire les changements ...
git add .
git commit -m "Add: Description de la feature"
git push origin feature/nouvelle-fonctionnalite
# Crée une Pull Request sur GitHub

# Frontend
cd ../frontend
git checkout -b feature/nouvelle-interface
# ... faire les changements ...
git add .
git commit -m "Add: Description de la feature"
git push origin feature/nouvelle-interface
# Crée une Pull Request sur GitHub
```

### Pour mettre à jour après les changements du backend

```bash
cd backend
git pull origin main
npm install  # ou pip install -r requirements.txt

cd ../frontend
git pull origin main
npm install
```

---

# 🔗 Lier les repos

## Créer un fichier central `.gitmodules` (avancé)

Si tu veux les deux repos comme **submodules** :

```bash
cd /Users/mohamed/Desktop/water-quality-ai-platform

# Ajoute submodules
git submodule add https://github.com/TON_USERNAME/water-quality-ai-backend.git backend
git submodule add https://github.com/TON_USERNAME/water-quality-ai-frontend.git frontend

# Commit
git add .gitmodules backend frontend
git commit -m "Add submodules for backend and frontend"
git push
```

**Avantage :** Les autres devs clonent un repo et obtiennent les deux

```bash
git clone --recurse-submodules https://github.com/TON_USERNAME/water-quality-ai-platform.git
```

---

# ✅ Checklist Final

- ✅ Crée les 2 repos GitHub (backend + frontend)
- ✅ Initialise Git localement pour chaque dossier
- ✅ Ajoute les fichiers de config (Procfile, .gitignore)
- ✅ Push les premiers commits vers GitHub
- ✅ Teste que les repos sont accessibles
- ✅ Configure l'authentification SSH (optionnel mais recommandé)
- ✅ Crée un repo monorepo pour la documentation (optionnel)

---

## 🚀 Prochaines étapes

1. Créer les 2 repos GitHub
2. Initialiser et pusher les code localement
3. Suivre [DEPLOYMENT.md](DEPLOYMENT.md) pour déployer
4. Partager les URLs GitHub avec l'équipe

---

**Besoin d'aide ?** Consulte :
- [GitHub Docs - Creating a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
- [Git Submodules](https://git-scm.com/book/en/v2/Git-Tools-Submodules)
