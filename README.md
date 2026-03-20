# SportTrainer - Plateforme d'Entraînement Sportif

Une plateforme d'entraînement sportif moderne avec intégration authentique de l'API Strava pour synchroniser vos séances d'entraînement en temps réel.

## ✨ Fonctionnalités

✅ **Authentification** - Inscription, connexion, JWT  
✅ **Profil Utilisateur** - Éditable et personnalisable  
✅ **Intégration Strava** - OAuth 2.0 avec synchronisation en temps réel  
✅ **Gestion des Séances** - Historique des activités Strava avec filtrage  
✅ **Gestion des Entraînements** - Créer, modifier, supprimer des plans  
✅ **Interface Responsive** - Design professionnel noir et rouge  
✅ **API Complète** - Toutes les routes pour la gestion des données  

## 🚀 Stack Technologique

- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Base de données**: Prisma + SQLite (extensible à PostgreSQL)
- **Authentification**: JWT + Strava OAuth 2.0
- **Déploiement**: Vercel

## 🔧 Installation Rapide

### Prérequis
- Node.js 18+ et npm/yarn
- Compte Strava Developer (pour les clés API)

### Étapes

1. **Cloner et installer**
```bash
git clone <votre-repo>
cd Sport
npm install
```

2. **Configurer les variables d'environnement**
```bash
cp .env.example .env.local
```

3. **Obtenir les clés Strava**
   - Allez sur [Strava Developer Settings](https://www.strava.com/settings/api)
   - Créez une application et copiez vos clés
   - Remplissez les variables dans `.env.local`:
```env
STRAVA_CLIENT_ID=your_client_id
STRAVA_CLIENT_SECRET=your_client_secret
STRAVA_REDIRECT_URI=http://localhost:3000/api/auth/strava/callback
JWT_SECRET=any_random_secret_key
```

4. **Initialiser la base de données**
```bash
npx prisma migrate dev --name init
```

5. **Lancer le serveur**
```bash
npm run dev
```

Accédez à l'application sur [http://localhost:3000](http://localhost:3000)

## 📱 Pages Principales

| Page | Description |
|------|-------------|
| `/` | Accueil |
| `/login` | Connexion |
| `/signup` | Création de compte |
| `/dashboard` | Accueil utilisateur |
| `/dashboard/profile` | Profil et paramètres |
| `/dashboard/sessions` | Historique Strava |
| `/dashboard/workouts` | Plans d'entraînement |
| `/dashboard/workouts/new` | Créer un plan |

## 🔌 API Endpoints

### Authentification
- `POST /api/auth/login` - Connexion
- `POST /api/auth/signup` - Inscription
- `GET /api/auth/strava` - Redirection OAuth Strava
- `GET /api/auth/strava/callback` - Callback Strava

### Utilisateur
- `GET /api/user/profile` - Récupérer le profil (utilise vraies données Strava)
- `PUT /api/user/profile` - Mettre à jour le profil

### Strava
- `GET /api/strava/sync` - Synchroniser les données Strava

### Entraînements (TODO)
- `GET /api/workouts` - Liste des entraînements
- `POST /api/workouts` - Créer un entraînement
- `PUT /api/workouts/[id]` - Modifier
- `DELETE /api/workouts/[id]` - Supprimer

## 🌐 Déploiement sur Vercel

Pour déployer sur Vercel avec le domaine `popop21.vercel.app`:

### Via GitHub
1. Poussez votre code sur GitHub
2. Connectez GitHub à Vercel
3. Entrez les variables d'environnement dans Vercel:
   - `STRAVA_REDIRECT_URI=https://popop21.vercel.app/api/auth/strava/callback`
   - `NEXT_PUBLIC_API_URL=https://popop21.vercel.app`
   - Autres variables (CLIENT_ID, SECRET, JWT_SECRET, DATABASE_URL)

4. Mettez à jour le redirect URI dans Strava Settings:
   - Allez sur https://www.strava.com/settings/api
   - Changez le Redirect URI en `https://popop21.vercel.app/api/auth/strava/callback`

### Via CLI Vercel
```bash
npm install -g vercel
vercel
```

## 🌐 Déploiement sur Netlify

Pour déployer sur Netlify (utilisez plutôt Vercel pour Next.js, mais Netlify est possible):

1. Ajoutez `netlify.toml` à la racine (déjà présent):
   - build command : `npm run build`
   - publish : `.netlify/output`
   - plugin : `@netlify/plugin-nextjs`

2. Installez le plugin localement:
```bash
npm install --save-dev @netlify/plugin-nextjs
```

3. Push sur GitHub et connectez le repo à Netlify.
4. En Netlify dashboard > Site settings > Build & deploy > Environment > Add variables :
   - `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`, `STRAVA_REDIRECT_URI=https://popop21.netlify.app/api/auth/strava/callback`, `JWT_SECRET`, `DATABASE_URL`, `NEXT_PUBLIC_API_URL=https://popop21.netlify.app`

5. Sur Strava :
   - Autorization Callback Domain : `popop21.netlify.app`

6. Déployez et attendez la fin, puis vérifiez l’URL.

> Si vous obtenez `404` sur `/`, ajoutez un redirect Netlify minimal (dans `netlify.toml`):
> ```toml
> [[redirects]]
>   from = "/*"
>   to = "/index.html"
>   status = 200
> ```

## 📊 Structure du Projet

```
src/
├── app/
│   ├── api/                    # Routes API
│   │   ├── auth/              # Authentification
│   │   ├── strava/            # Intégration Strava
│   │   ├── user/              # Endpoints utilisateur
│   │   └── workouts/          # Gestion entraînements
│   ├── dashboard/             # Pages du dashboard
│   ├── (auth)/               # Pages login/signup
│   └── layout.tsx            # Layout principal
├── components/               # Composants réutilisables
├── lib/                      # Utilities
└── styles/                   # Styles globaux
prisma/
└── schema.prisma            # Schéma de base de données
public/                       # Assets statiques
```

## 🔐 Sécurité

- ✅ JWT pour l'authentification
- ✅ Strava OAuth 2.0
- ✅ Tokens stockés de manière sécurisée
- ✅ Variables sensibles en environnement
- ✅ HTTPS en production (Vercel)

## 📝 Prochaines Étapes

- [ ] Implémentation complète de la base de données
- [ ] Synchronisation automatique des activités Strava
- [ ] Recommandations d'entraînement intelligentes
- [ ] Export des statistiques
- [ ] Tests unitaires et E2E
- [ ] Support de plusieurs langues

## 🤝 Contribution

Pour toute suggestion ou bug report, veuillez ouvrir une issue.

## 📄 Licence

MIT

---

**Note**: Cette application utilise **le vrai compte Strava** pour toutes les données d'entraînement. Aucune donnée fictive n'est utilisée.
