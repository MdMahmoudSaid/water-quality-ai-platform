# 📖 Guide d'installation - Water Quality AI Platform

Ce guide explique comment **cloner et faire fonctionner** le projet Water Quality AI sur ton ordinateur.

---

## ✅ Étape 1 : Vérifier les prérequis

Avant de commencer, assure-toi d'avoir installé les éléments suivants :

### Python 3.11+
```bash
python3 --version
# Doit afficher 3.11 ou plus
# Si absent, télécharge depuis : https://www.python.org/downloads/
```

### Node.js 18+ et npm
```bash
node --version
npm --version
# Doit afficher 18+ pour Node
# Si absent, télécharge depuis : https://nodejs.org/
```

### Git
```bash
git --version
# Si absent, télécharge depuis : https://git-scm.com/
```

---

## 📥 Étape 2 : Cloner le projet depuis GitHub

```bash
# Clone le repo back-end 
git clone https://github.com/MdMahmoudSaid/water-quality-ai-backend.git
# Clone le repo back-end 
git clone https://github.com/MdMahmoudSaid/water-quality-ai-frontend.git

# Accède au dossier
cd water-quality-ai-platform
```

---

## ⚙️ Étape 3 : Configurer le Backend

Ouvre un **premier terminal** et exécute :

```bash
# Accède au dossier backend
cd backend

# Crée un environnement virtuel Python
python3.11 -m venv venv

# Active l'environnement virtuel
# Sur macOS/Linux :
source venv/bin/activate

# Sur Windows (PowerShell) :
# .\venv\Scripts\Activate.ps1

# Sur Windows (CMD) :
# venv\Scripts\activate

# Installe les dépendances
pip install -r requirements.txt
```

**Résultat attendu :** Le prompt affiche `(venv)` avant le chemin.

---

## 🚀 Étape 4 : Démarrer le Backend

Dans le **premier terminal** (avec le venv activé) :

```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Résultat attendu :**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

✅ **Le backend s'exécute sur :** 
- `http://localhost:8000`
- `http://127.0.0.1:8000`
- Documentation : `http://localhost:8000/docs`

**Ne ferme pas ce terminal !**

---

## 📦 Étape 5 : Configurer le Frontend

Ouvre un **deuxième terminal** et exécute :

```bash
# Accède au dossier frontend
cd frontend

# Installe les dépendances Node.js
npm install
```

**Résultat attendu :**
```
added XXX packages
```

---

## 🎨 Étape 6 : Démarrer le Frontend

Dans le **deuxième terminal** :

```bash
npm run dev
```

**Résultat attendu :**
```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.100.136:5173/
```

✅ **Le frontend s'exécute sur :** `http://localhost:5173`

---

## ✨ Étape 7 : Vérifier que tout fonctionne

1. **Ouvre ton navigateur** → `http://localhost:5173`

2. **Tu devrais voir la page d'accueil** de Water Quality AI

3. **Clique sur "Créer un compte"**

4. **Crée un compte** avec ces infos :
   - Nom complet : `Test User`
   - Email : `test@example.com`
   - Mot de passe : `Password123`

5. **Clique sur "Créer le compte"**

6. **Tu devrais voir le Dashboard** ✅

---

## 🎯 Utilisation de l'application

### Dashboard
- Voir les statistiques de tes analyses
- Voir l'historique des prédictions

### Analyser
- Upload une image microscopique
- Le modèle prédit le micro-organisme
- Voir la confiance et les probabilités

### Historique
- Voir toutes tes analyses précédentes

### Notre modèle
- Comprendre le modèle ResNet50 utilisé

---

## 🔌 API Backend

L'API est accessible sur : `http://localhost:8000`

### Documentation interactive
- Swagger UI : `http://localhost:8000/docs`
- ReDoc : `http://localhost:8000/redoc`

### Endpoints principaux
```
POST /auth/register              Créer un compte
POST /auth/login                 Se connecter
GET  /me                         Infos utilisateur
POST /predict                    Upload image + prédiction
GET  /history                    Historique
GET  /stats                      Statistiques
```

---

## 🛑 Arrêter les serveurs

Pour arrêter les serveurs :

**Backend (Terminal 1) :** `Ctrl+C`  
**Frontend (Terminal 2) :** `Ctrl+C`

---

## 🐛 Dépannage

### ❌ "Python command not found"
```bash
# Utilise python3 au lieu de python
python3.11 -m venv venv
```

### ❌ "No module named 'pip'"
```bash
# Réinstalle pip
python3 -m ensurepip --upgrade
```

### ❌ "Virtualenv activation doesn't work"
```bash
# Essaie cette syntaxe pour Windows PowerShell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\venv\Scripts\Activate.ps1
```

### ❌ "npm: command not found"
- Node.js n'est pas installé
- Télécharge depuis : https://nodejs.org/

### ❌ "Port 8000/5173 déjà utilisé"
```bash
# Kill les processus existants (macOS/Linux)
lsof -i :8000
kill -9 <PID>

# Ou utilise un autre port
python -m uvicorn app.main:app --port 8001
```

### ❌ "CORS error" ou "Cannot connect to API"
- Assure-toi que le backend s'exécute sur le port 8000
- Assure-toi que le frontend s'exécute sur le port 5173
- Recharge la page (Ctrl+R ou Cmd+R)

### ❌ Les modifications ne s'appliquent pas
```bash
# Backend (redémarrage auto avec --reload)
# Frontend : redémarrage auto avec npm run dev

# Si rien ne change, vide le cache du navigateur
# Ctrl+Shift+Delete ou Cmd+Shift+Delete
```

---

## 📊 Structure après installation

```
water-quality-ai-platform/
├── backend/
│   ├── venv/                         ✅ Créé automatiquement
│   ├── app/                          ✅ Code de l'API
│   ├── best_resnet_model.h5         ✅ Modèle IA
│   ├── water_quality.db             ✅ BD (créée à la 1ère requête)
│   ├── requirements.txt             ✅ Dépendances Python
│   └── ...
│
├── frontend/
│   ├── node_modules/                ✅ Créé par npm install
│   ├── src/                         ✅ Code React
│   ├── package.json                 ✅ Dépendances Node
│   └── ...
│
└── README.md
```

---

## 🔑 Variables d'environnement

Un fichier `.env` est créé automatiquement. Si besoin de le modifier :

**Fichier :** `backend/.env`

```env
DATABASE_URL=sqlite:///water_quality.db
JWT_SECRET_KEY=change-this-secret-key-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
MAX_UPLOAD_SIZE_MB=5
```

---

## 📝 Prochaines étapes

1. **Explore le code** dans `backend/app/` et `frontend/src/`
2. **Teste les endpoints** via Swagger : `http://localhost:8000/docs`
3. **Upload une image** pour voir le modèle en action
4. **Lis le README.md** pour plus de détails

---

## 🆘 Besoin d'aide ?

Si tu rencontres un problème :

1. Vérifie que les deux serveurs s'exécutent (`backend` + `frontend`)
2. Consulte la section "Dépannage" ci-dessus
3. Vide le cache du navigateur
4. Redémarre les serveurs
5. Ouvre une issue sur GitHub

---

**Prêt ? Ouvre `http://localhost:5173` et commence ! 🌊**
