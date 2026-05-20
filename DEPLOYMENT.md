# 🚀 Guide de déploiement - Water Quality AI Platform

Ce guide explique comment **déployer** l'application Water Quality AI en production.

---

## 🌐 Options de déploiement

### Backend (FastAPI)

| Plateforme | Coût | Facilité | Recommandé |
|-----------|------|---------|-----------|
| **Heroku** | Gratuit (limité) | ⭐⭐⭐⭐ | ✅ Débutants |
| **Railway** | $5/mois | ⭐⭐⭐⭐ | ✅ Recommandé |
| **Render** | Gratuit | ⭐⭐⭐⭐ | ✅ Bon choix |
| **DigitalOcean** | $5+/mois | ⭐⭐⭐ | Pour VPS |
| **AWS/Google Cloud** | Variable | ⭐⭐ | Complexe |

### Frontend (React)

| Plateforme | Coût | Facilité | Recommandé |
|-----------|------|---------|-----------|
| **Vercel** | Gratuit | ⭐⭐⭐⭐⭐ | ✅ Meilleur choix |
| **Netlify** | Gratuit | ⭐⭐⭐⭐⭐ | ✅ Très bon |
| **GitHub Pages** | Gratuit | ⭐⭐⭐ | Simple |
| **AWS S3** | ~$1/mois | ⭐⭐⭐ | Bon marché |

---

## 🎯 Déploiement Recommandé (Gratuit/Budget)

### **Frontend sur Vercel** + **Backend sur Railway**

---

# 1️⃣ Déployer le Frontend sur Vercel

## Étape 1 : Préparer le Frontend

```bash
cd frontend

# Vérifier que le build fonctionne localement
npm run build
npm run preview
```

## Étape 2 : Créer un compte Vercel

1. Va sur [vercel.com](https://vercel.com)
2. Clique sur **"Sign Up"**
3. Connecte-toi avec **GitHub**

## Étape 3 : Importer le projet

1. Dans Vercel, clique sur **"New Project"**
2. Clique sur **"Import Git Repository"**
3. Sélectionne ton repo GitHub `water-quality-ai-platform`
4. Configure :
   - **Framework Preset** : Vite
   - **Root Directory** : `frontend`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`

## Étape 4 : Configurer les variables d'environnement

Dans les paramètres Vercel, ajoute :

```env
VITE_API_URL=https://ton-backend.railway.app
```

## Étape 5 : Deploy

Clique sur **"Deploy"** ✅

**Résultat :** Ton frontend est accessible sur `https://ton-projet.vercel.app`

---

# 2️⃣ Déployer le Backend sur Railway

## Étape 1 : Préparer le Backend

```bash
cd backend

# Vérifie que tout fonctionne localement
python -m uvicorn app.main:app --reload
```

## Étape 2 : Créer un compte Railway

1. Va sur [railway.app](https://railway.app)
2. Clique sur **"Start New Project"**
3. Connecte-toi avec **GitHub**

## Étape 3 : Importer le projet

1. Clique sur **"Deploy from GitHub repo"**
2. Sélectionne ton repo `water-quality-ai-platform`

## Étape 4 : Configurer le déploiement

1. Dans Railway, clique sur **"Add Environment Variables"**
2. Ajoute les variables :

```env
DATABASE_URL=sqlite:///./water_quality.db
JWT_SECRET_KEY=generate-a-secure-key-here-min-32-chars
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
CORS_ORIGINS=https://ton-frontend.vercel.app,http://localhost:5173
MAX_UPLOAD_SIZE_MB=5
```

3. Configure le **Root Directory** : `backend`

## Étape 5 : Ajouter un Procfile

Crée `backend/Procfile` :

```
web: uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

## Étape 6 : Deploy

Railway déploiera automatiquement ✅

**Résultat :** Ton backend est accessible sur `https://ton-backend-xyz.railway.app`

---

# 3️⃣ Mettre à jour la configuration Frontend

Une fois le backend déployé, mets à jour l'URL de l'API :

### Dans Vercel

1. Va dans **Settings** → **Environment Variables**
2. Mets à jour `VITE_API_URL` avec l'URL du backend Railway
3. Redéploie

### Résultat final

- ✅ Frontend : `https://water-quality-ai.vercel.app`
- ✅ Backend : `https://water-quality-ai-backend.railway.app`

---

## 🔐 Production Checklist

Avant de déployer, assure-toi que :

- ✅ `JWT_SECRET_KEY` est une chaîne aléatoire sécurisée (min 32 caractères)
- ✅ `CORS_ORIGINS` n'inclut QUE le frontend en production
- ✅ Les secrets ne sont PAS stockés dans Git (utilise les variables d'env)
- ✅ Le modèle `best_resnet_model.h5` est inclus dans le repo (ou téléchargeable)
- ✅ La base de données SQLite peut être réinitialisée sans perte critique
- ✅ Les logs sont correctement configurés
- ✅ Les requêtes HTTPS sont forcées

---

## 🔧 Variables d'environnement sécurisées

### Générer une clé JWT sécurisée

```bash
python3 -c "import secrets; print(secrets.token_urlsafe(32))"
```

Copie le résultat et mets-le dans `JWT_SECRET_KEY`.

---

## 📊 Monitoring et Logs

### Sur Vercel
- Clique sur ton projet
- Onglet **"Analytics"** → Voir les performances
- Onglet **"Deployments"** → Voir l'historique

### Sur Railway
- Dashboard → Voir les logs en temps réel
- Onglet **"Logs"** → Dépannage

---

## 🆘 Problèmes courants

### ❌ Backend crash avec "ModuleNotFoundError"
```bash
# Assure-toi que requirements.txt est dans le dossier backend
# Et que le Procfile pointe vers le bon chemin
```

### ❌ Frontend ne peut pas se connecter au backend
```
Vérifie que :
1. VITE_API_URL pointe vers la bonne URL
2. CORS_ORIGINS inclut l'URL du frontend
3. Redéploie après les changements
```

### ❌ Le modèle ne charge pas
```bash
# Assure-toi que best_resnet_model.h5 est dans le repo
# Sinon, ajoute-le avec Git LFS
```

### ❌ Timeout sur Railway
```bash
# Le modèle est volumineux (300+ MB)
# Railway a besoin de temps pour télécharger et charger le modèle
# Augmente le timeout ou utilise un stockage en ligne (AWS S3)
```

---

## 🚀 Alternative : Déploiement avec Docker

Si tu veux plus de contrôle, crée un `Dockerfile` :

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY backend/requirements.txt .
RUN pip install -r requirements.txt
COPY backend .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Ensuite déploie sur :
- AWS ECS
- DigitalOcean App Platform
- Fly.io

---

## 📈 Après le déploiement

1. **Teste l'application complète**
   - Inscription/connexion
   - Upload d'image
   - Prédiction

2. **Configure le monitoring**
   - Alertes pour les erreurs
   - Logs centralisés

3. **Configure le domaine personnalisé**
   - Vercel : Onglet "Domains"
   - Railway : Custom Domain

4. **Mets à jour le DNS**
   - Ajoute les records fournis par Vercel/Railway

---

## 💡 Conseils de production

- ✅ Utilise une base de données robuste (PostgreSQL) au lieu de SQLite
- ✅ Stocke les images sur AWS S3 au lieu du disque local
- ✅ Ajoute un cache (Redis) pour les performances
- ✅ Configure des backups automatiques
- ✅ Utilise HTTPS partout (automatique sur Vercel/Railway)
- ✅ Ajoute un CDN pour les assets statiques (Cloudflare)

---

## 🎯 Résumé rapide

| Étape | Action |
|-------|--------|
| 1 | Push sur GitHub |
| 2 | Déploie Frontend sur Vercel |
| 3 | Déploie Backend sur Railway |
| 4 | Configure les URLs |
| 5 | Teste en production |
| 6 | Configure un domaine |

---

**Besoin d'aide ?** Consulte la doc officielle :
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app/)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)

Bonne chance ! 🚀
