# 🚀 Configuration Rapide Strava

## Étape 1: Créer une App Strava

1. Allez sur: **https://www.strava.com/settings/api**
2. Cliquez **"Create & Manage Your App"**
3. Remplissez:
   - **Application name**: `SportTrainer`
   - **Website**: `http://localhost:3000`
   - **Description**: `Platform d'entraînement sportif`

## Étape 2: Uploader l'Icône

1. Après création, cliquez **"Update"**
2. Téléchargez: `/public/app-icon.svg`
3. Cliquez **"Save"**

## Étape 3: Récupérer les Credentials

Sur la page de votre app Strava, vous verrez:
- `Client ID` (ex: 12345)
- `Client Secret` (ex: abc123...)

## Étape 4: Configurer .env.local

Ouvrez `.env.local` et mettez à jour:

```env
STRAVA_CLIENT_ID=votre_client_id
STRAVA_CLIENT_SECRET=votre_client_secret
STRAVA_REDIRECT_URI=http://localhost:3000/api/auth/strava/callback
```

⚠️ **Exemple avec vrais IDs (à remplacer):**
```env
STRAVA_CLIENT_ID=98765
STRAVA_CLIENT_SECRET=e543f9a8b7c6d5e4f3g2h1i0j9k8l7m6
STRAVA_REDIRECT_URI=http://localhost:3000/api/auth/strava/callback
```

## Étape 5: Tester la Connexion

1. Lancez le serveur:
```bash
npm run dev
```

2. Allez sur: http://localhost:3000/dashboard/profile

3. Cliquez **"Connecter Strava"**

4. Vous serez redirigé vers Strava pour autoriser

5. Une fois autorisé, vous serez redirigé au dashboard

## ✅ C'est Prêt!

Vos activités Strava vont maintenant s'afficher dans **Mes Séances** 🎉

---

### 🤔 Besoin d'aide?

**"Redirect URI mismatch"**
→ Vérifiez que l'URL dans Strava = `http://localhost:3000/api/auth/strava/callback`

**"Invalid Client ID"**
→ Vérifiez STRAVA_CLIENT_ID dans `.env.local`

**Token expiré?**
→ Le système va utiliser le refresh_token automatiquement
