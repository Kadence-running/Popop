# Guide de Déploiement sur Vercel

Ce document explique comment déployer l'application sur Vercel avec le domaine `popop21.vercel.app`.

## 1. Préparation sur GitHub

1. Assurez-vous que votre code est sur GitHub
2. Vérifiez que `.env.local` **n'est pas** committé (c'est dans le .gitignore)
3. Tous les secrets doivent être dans `.env.example` commentés

## 2. Configuration Vercel

### Connecter GitHub à Vercel

1. Allez sur [Vercel Dashboard](https://vercel.com/dashboard)
2. Cliquez sur "Add New..." → "Project"
3. Sélectionnez votre repository GitHub
4. Cliquez sur "Import"

### Configurer les Variables d'Environnement

Sur la page de configuration du projet Vercel, ajoutez ces variables:

| Variable | Valeur |
|----------|--------|
| `STRAVA_CLIENT_ID` | Votre Client ID Strava |
| `STRAVA_CLIENT_SECRET` | Votre Client Secret Strava |
| `STRAVA_REDIRECT_URI` | `https://popop21.vercel.app/api/auth/strava/callback` |
| `JWT_SECRET` | Une clé secrète forte (générez avec: `openssl rand -base64 32`) |
| `DATABASE_URL` | `file:./dev.db` ou URL PostgreSQL |
| `NEXT_PUBLIC_API_URL` | `https://popop21.vercel.app` |

**Important**: `NEXT_PUBLIC_API_URL` start with `NEXT_PUBLIC_` pour être accessible côté client.

## 3. Configuration Strava pour Production

### Mettre à Jour le Redirect URI

1. Allez sur [Strava Developer Settings](https://www.strava.com/settings/api)
2. Dans "Authorization Callback Domain", changez:
   - Ancien: `localhost:3000`
   - Nouveau: `popop21.vercel.app`
3. Sauvegardez

### Variables Strava à Utiliser

- **Application Name**: SportTrainer (ou votre choix)
- **Website**: https://popop21.vercel.app
- **Authorization Callback Domain**: popop21.vercel.app

## 4. Déployer

1. Vercel détecte automatiquement que c'est un projet Next.js
2. La commande `npm run build` s'exécutera
3. Votre site sera accessible sur `https://popop21.vercel.app` après quelques minutes

## 5. Tester après Déploiement

1. Allez sur https://popop21.vercel.app
2. Testez le flux de connexion:
   - Cliquez sur "Login"
   - Testez la création de compte ou la connexion
   - Essayez de vous connecter avec Strava
3. Vérifiez que les vraies données Strava s'affichent dans le profil

## 6. Dépannage

### Erreur "Invalid redirect URI"
→ Vérifiez que vous avez mis à jour le domain dans Strava Settings

### Erreur "Cannot find .env.local"
→ C'est normal, Vercel utilise les variables du dashboard

### Erreur 404 sur certaines routes
→ Assurez-vous que la build s'est bien passée (vérifiez les logs de build)

### Les données Strava ne s'affichent pas
→ Vérifiez que les tokens sont stockés en cookies et que l'API reçoit les bons headers

## 7. Surveillance et Logs

Pour voir les logs de votre application:
1. Allez dans Vercel Dashboard
2. Sélectionnez votre project
3. Cliquez sur "Deployments"
4. Cliquez sur le déploiement actif
5. Cliquez sur "Functions" ou "Logs" pour voir l'activité serveur

## 8. Updates Futures

Si vous modifiez le code:
1. Poussez sur GitHub
2. Vercel redéploiera automatiquement
3. Attendez que le déploiement soit terminé
4. Testez à nouveau sur https://popop21.vercel.app

---

**Questions?** Consultez:
- [Docs Vercel Next.js](https://vercel.com/docs/frameworks/nextjs)
- [Docs Strava API](https://developers.strava.com)
