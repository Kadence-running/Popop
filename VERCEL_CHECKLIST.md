# ✅ Checklist Vercel Pré-Déploiement

Utilisez cette checklist avant de déployer sur Vercel.

## 1. Code Préparation
- [x] Code compilé sans erreurs (`npm run build` réussi)
- [x] `.env.local` **n'est pas** committé (dans .gitignore)
- [x] `.env.example` contient tous les paramètres
- [x] Pas de secrets ou de tokens en dur dans le code
- [x] Git initialized (`git init` et premier commit)
- [x] Code poussé sur GitHub

## 2. Configuration Fichiers
- [x] `package.json` exist avec dépendances correctes
- [x] `next.config.js` configuré pour Vercel
- [x] `vercel.json` créé avec paramètres env
- [x] `tsconfig.json` correct
- [x] `.gitignore` ignore les fichiers sensibles
- [x] README.md est à jour

## 3. Strava Setup
- [ ] Vous avez une application Strava (https://www.strava.com/settings/api)
- [ ] Vous connaissez votre Client ID
- [ ] Vous connaissez votre Client Secret
- [ ] Vous avez mise à jour le "Authorization Callback Domain" en `popop21.vercel.app`
  - Pas `localhost:3000`
  - Pas `http://` ou `https://`
  - Juste le domain: `popop21.vercel.app`

## 4. Vercel Setup
- [ ] Vous avez un compte Vercel (vercel.com)
- [ ] Vous avez connecté GitHub à Vercel
- [ ] Vous avez sélectionné votre repository

## 5. Variables d'Environnement Vercel
Avant de cliquer "Deploy", assurez-vous d'avoir:

### Variables Essentielles:
```
STRAVA_CLIENT_ID = [votre_client_id]
STRAVA_CLIENT_SECRET = [votre_client_secret]
STRAVA_REDIRECT_URI = https://popop21.vercel.app/api/auth/strava/callback
JWT_SECRET = [random_strong_key]
DATABASE_URL = file:./dev.db
NEXT_PUBLIC_API_URL = https://popop21.vercel.app
```

### Comment les ajouter:
1. Dans Vercel Dashboard → Project → Settings → Environment Variables
2. Chaque variable: Key = value
3. Sauvegarder

## 6. Test Post-Déploiement
Après le déploiement Vercel:

- [ ] Allez sur https://popop21.vercel.app
- [ ] La page d'accueil charge
- [ ] Les images et styles s'affichent
- [ ] Cliquez sur "Login" ou "Sign Up"
- [ ] Essayez de créer un compte (email/password)
- [ ] Essayez "Connect Strava"
- [ ] Vous êtes redirigé vers Strava
- [ ] Les données Strava s'affichent après connexion

## 7. Dépannage Courant

### ❌ "Invalid Redirect URI"
**Solution**: Mettez à jour le domain dans Strava Settings

### ❌ "PORT already in use"
**Solution**: C'est normal en production sur Vercel, ignorez

### ❌ "Cannot find .env.local"
**Solution**: C'est normal, Vercel utilise ses propres variables d'env

### ❌ Les données ne s'affichent pas
**Solution**: Vérifiez les logs Vercel (Functions → Logs)

## 8. Bonnes Pratiques
- ✅ Utilisez HTTPS en production (Vercel le fait automatiquement)
- ✅ Gardez les secrets hors du code
- ✅ Testez en staging avant la production
- ✅ Vérifiez les logs Vercel si quelque chose ne fonctionne pas
- ✅ Mettez à jour le domain Strava si vous changez d'URL

---

**Plus d'infos**: Consultez [DEPLOYMENT.md](./DEPLOYMENT.md)
