# 🔐 Flux d'Authentification Strava

## Diagramme du Flux Complet

```
┌─────────────────────────────────────────────────────────────────┐
│                     APPLICATION SPORTTRAINER                     │
└─────────────────────────────────────────────────────────────────┘

1️⃣  UTILISATEUR CLIQUE "CONNECTER STRAVA"
   
   Dashboard Profile
        ↓
   handleConnectStrava()
        ↓
   window.location.href = '/api/auth/strava'

2️⃣  REDIRECTION VERS L'AUTHENTIFICATION STRAVA

   GET /api/auth/strava
        ↓
   Génère URL OAuth Strava avec:
   - client_id
   - redirect_uri
   - scope (read, activity:read_all)
        ↓
   Redirige vers:
   https://www.strava.com/oauth/authorize?client_id=XXX&redirect_uri=YYY&scope=ZZZ

3️⃣  UTILISATEUR AUTORISE L'APPLICATION

   Strava lui demande:
   ✓ Accès à la lecture des activités
   ✓ Accès aux données personnelles
   ✓ Etc.
        ↓
   Utilisateur clique "Autoriser"

4️⃣  STRAVA REDIRIGE VERS LE CALLBACK

   Strava => /api/auth/strava/callback?code=AUTH_CODE&scope=...
        ↓
   GET /api/auth/strava/callback (route.ts)
        ↓
   Reçoit le code d'autorisation

5️⃣  ÉCHANGE LE CODE CONTRE UN TOKEN

   Backend fait appel à Strava:
   POST https://www.strava.com/api/v3/oauth/token
   
   Avec:
   {
     "client_id": "12345",
     "client_secret": "secret",
     "code": "code_from_strava",
     "grant_type": "authorization_code"
   }
        ↓
   Reçoit en réponse:
   {
     "access_token": "token123...",
     "refresh_token": "refresh...",
     "athlete": {
       "id": 987654,
       "firstname": "John",
       "lastname": "Doe"
     }
   }

6️⃣  SAUVEGARDER LE TOKEN (TODO)

   Prisma:
   UPDATE users SET
     strava_id = 987654,
     strava_token = "token123...",
     strava_refresh_token = "refresh..."
   WHERE id = userId
        ↓
   Créer un JWT token pour l'utilisateur

7️⃣  REDIRECTION AU DASHBOARD

   /api/auth/strava/callback
        ↓
   Sauvegarde le token en cookie
        ↓
   Redirige vers /dashboard
        ↓
   ✅ Utilisateur authentifié avec Strava!

8️⃣  SYNCHRONISER LES ACTIVITÉS (À LA DEMANDE)

   GET /api/strava/sync
        ↓
   Utilise le token Strava pour appeler:
   GET https://www.strava.com/api/v3/athlete/activities
        ↓
   Récoit la liste des activités:
   [
     {
       "id": 123456,
       "name": "Morning Run",
       "type": "Run",
       "distance": 5000,
       "moving_time": 1800,
       "start_date": "2024-03-20T06:00:00Z"
     },
     ...
   ]
        ↓
   Crée des Sessions en base de données (TODO)
   INSERT INTO sessions (user_id, strava_id, title, distance, duration, date) VALUES (...)
        ↓
   Les activités apparaissent dans "Mes Séances" ✅
```

## 🔑 Variables d'Environnement Requises

```env
# .env.local

# === OBLIGATOIRE POUR STRAVA ===
STRAVA_CLIENT_ID=votre_client_id_ici
STRAVA_CLIENT_SECRET=votre_client_secret_ici
STRAVA_REDIRECT_URI=http://localhost:3000/api/auth/strava/callback

# === POUR LA PROD (NETLIFY) ===
# STRAVA_REDIRECT_URI=https://votre-app.netlify.app/api/auth/strava/callback
```

## 📝 Fichiers à Implémenter

Actuellement les fichiers suivants sont **complètement configurés**:

✅ `/api/auth/strava/route.ts` - Redirige vers Strava
✅ `/api/auth/strava/callback/route.ts` - Gère le callback
✅ `/api/strava/sync/route.ts` - Synchronise les activités
✅ `Dashboard/profile/page.tsx` - Bouton de connexion

🔲 **À faire** (avec Prisma):
- Sauvegarder le token Strava en base de données
- Créer les Sessions à partir des activités
- Implémenter le refresh token automatique
- Implémenter la déconnexion Strava

## 🌐 URL Importantes

- **Strava API Docs**: https://developers.strava.com/docs/
- **OAuth Reference**: https://developers.strava.com/docs/authentication/
- **Your Apps**: https://www.strava.com/settings/api

## ✨ Points Clés

1. ✅ L'app redirige l'utilisateur vers Strava
2. ✅ Strava redirige vers votre callback avec un code
3. ✅ Vous échangez le code contre un token
4. ✅ Vous sauvegardez le token
5. ✅ Vous utilisez le token pour accéder à l'API Strava

C'est tout! Le flux est simple 🚀
