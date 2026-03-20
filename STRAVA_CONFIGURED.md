# ✅ Configuration Strava Complète

Vos credentials Strava ont été ajoutés à `.env.local`:

```env
STRAVA_CLIENT_ID=214190
STRAVA_CLIENT_SECRET=e8436f45f5daa6280508d574067285749037a50f2
STRAVA_REDIRECT_URI=http://localhost:3000/api/auth/strava/callback
```

## 🚀 Prochaines Actions

### 1. Lancer l'Application

```powershell
cd "c:\Users\antoi\Desktop\Argent\Sport"
npm run dev
```

Vous verrez:
```
> next dev
  ▲ Next.js 14.0.0

  ◆ Local:        http://localhost:3000
```

### 2. Tester l'Intégration Strava

1. Allez sur: **http://localhost:3000**
2. Inscrivez-vous ou connectez-vous
3. Allez dans **Profil** (dashboard/profile)
4. Cliquez **"Connecter Strava"**
5. Vous serez redirigé vers Strava pour autoriser
6. Une fois autorisé, vous serez redirigé au dashboard ✅

### 3. Vérifier la Connexion

Une fois connecté, vous devriez voir:
- ✅ "Votre compte Strava est connecté"
- Un bouton "Déconnecter"

### 4. Synchroniser vos Activités

Les activités Strava vont s'afficher dans la page **"Mes Séances"**

## 📝 Tokens Strava

Vous avez reçu de Strava:
- **Token d'accès**: 4b1da7cebba12ae78542e706dc22983d63935961
- **Token d'actualisation**: b6730fad76cf7550cf71b029797b9ecfcc94cba

⚠️ **Ces tokens sont utilisés automatiquement** - Ne les partagez jamais!

Ils sont configurés pour:
- ✅ Lire vos activités (`read`)
- ✅ Accès complet aux activités (`activity:read_all`)

## 📱 Étapes de Déploiement (Plus tard)

Quand vous déploierez sur **Netlify**:

1. Allez sur votre dashboard Netlify
2. Paramètres → Variables d'environnement
3. Ajoutez:
```env
STRAVA_CLIENT_ID=214190
STRAVA_CLIENT_SECRET=e8436f45f5daa6280508d574067285749037a50f2
STRAVA_REDIRECT_URI=https://votre-app.netlify.app/api/auth/strava/callback
```

4. Mettez à jour aussi Strava:
   - Allez sur https://www.strava.com/settings/api
   - Modifiez et ajoutez la nouvelle URL:
   ```
   https://votre-app.netlify.app/api/auth/strava/callback
   ```

## ✨ C'est Prêt!

Lancez simplement:
```bash
npm run dev
```

Et testez la connexion Strava! 🎉
