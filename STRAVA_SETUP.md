# Configuration de l'Intégration Strava

## 📋 Étapes pour Configurer Strava OAuth

### 1. Créer votre Application Strava

1. Allez sur [Strava Developer Settings](https://www.strava.com/settings/api)
2. Cliquez sur **"Create & Manage Your App"**
3. Remplissez les informations:
   - **Application name**: `SportTrainer`
   - **Website**: `http://localhost:3000` (développement)
   - **Category**: `Fitness`
   - **Club**: (optionnel)
   - **Description**: `Platform d'entraînement sportif avec synchronisation Strava`

### 2. Ajouter l'Icône de l'Application

1. Après avoir créé l'app, cliquez sur **"Update"**
2. Téléchargez l'icône depuis: `public/app-icon.svg`
3. Sauvegardez

### 3. Récupérer vos Credentials

Vous trouverez deux informations importantes:
- **Client ID** 
- **Client Secret**

⚠️ **Ne partez jamais votre Client Secret publiquement!**

Exemple:
```
Client ID: 12345
Client Secret: abcdefghijklmnop1234567890abcdefghijkl
```

### 4. Configurer votre `.env.local`

Mettez à jour votre fichier `.env.local`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your_very_secure_jwt_secret_key_here_change_this"

# Strava Configuration
STRAVA_CLIENT_ID="votre_client_id"
STRAVA_CLIENT_SECRET="votre_client_secret"
STRAVA_REDIRECT_URI="http://localhost:3000/api/auth/strava/callback"

NEXT_PUBLIC_API_URL="http://localhost:3000"
```

### 5. Autorisation Strava

Sur la page des paramètres Strava, vous devez autoriser les permissions:
- [x] **read** - Lire les données des activités
- [x] **activity:read_all** - Accès à toutes les activités
- [x] **activity:write** - Créer et modifier les activités (optionnel)

## 🔑 Flux OAuth Strava

```
1. Utilisateur clique "Se connecter avec Strava"
         ↓
2. Redirection vers: https://www.strava.com/oauth/authorize
         ↓
3. Utilisateur authenticate et autorise
         ↓
4. Redirection vers: /api/auth/strava/callback?code=XXXXX
         ↓
5. Backend échange code contre token
         ↓
6. Token sauvegardé en base de données
         ↓
7. Synchronisation des activités Strava
```

## 📝 Routes API à Implémenter

### Obtenir le Token
```
GET /api/auth/strava
→ Redirige vers Strava OAuth
```

### Callback Strava
```
GET /api/auth/strava/callback?code=XXXXX&scope=read,activity:read_all
→ Échange le code contre un token
→ Sauvegarde en base de données
→ Redirige vers /dashboard
```

### Synchroniser les Activités
```
GET /api/strava/sync
→ Récupère les activités depuis Strava
→ Crée des Sessions en base de données
```

## 🚀 Pour Tester en Production

Quand vous déployerez sur Netlify:

1. Mettez à jour les variables d'environnement dans Netlify:
```
STRAVA_REDIRECT_URI=https://your-app.netlify.app/api/auth/strava/callback
```

2. Créez une **nouvelle application Strava** pour production (facultatif)

3. Mettez à jour le Website sur Strava:
```
https://your-app.netlify.app
```

## 🔗 Ressources Utiles

- [Documentation Strava API v3](https://developers.strava.com/docs/reference/)
- [OAuth 2.0 Flow](https://developers.strava.com/docs/authentication/)
- [Scopes Strava](https://developers.strava.com/docs/authentication/#token-exchange)

## ⚙️ Dépannage

### "Invalid Client ID"
→ Vérifiez que STRAVA_CLIENT_ID est correct

### "Redirect URI mismatch"
→ L'URL de callback doit correspondre exactement à celle configurée sur Strava

### Token expiré
→ Utilisez le refresh_token pour obtenir un nouveau token automatiquement
