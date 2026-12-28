# Aviator Predictor Pro — Step 3 patch

## Fichiers
Copier les fichiers du dossier `server/` dans le projet existant en conservant les mêmes chemins.
Exécuter le SQL `database/aviator-rounds-step3.sql` dans Supabase SQL Editor.

## Dépendance serveur
Dans `server/`, installer la dépendance si elle n'existe pas déjà :
`npm install @supabase/supabase-js`

## Branchement des routes
Dans `server/src/index.js`, ajouter les imports :
```js
import providersRouter from "./routes/providers.js";
import roundsRouter from "./routes/rounds.js";
import statsRouter from "./routes/stats.js";
```
Puis, après la création de `app` :
```js
app.use("/api/providers", providersRouter);
app.use("/api/rounds", roundsRouter);
app.use("/api/stats", statsRouter);
```

## Variables Render
Configurer côté Render uniquement :
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Ne jamais mettre `SUPABASE_SERVICE_ROLE_KEY` dans le frontend, `.env` public, ni GitHub.

## Endpoints disponibles
- `GET /api/providers`
- `GET /api/rounds?provider=SPRIBE&limit=30`
- `GET /api/rounds?provider=STUDIO&limit=30`
- `GET /api/stats?provider=SPRIBE`
- `GET /api/stats?provider=STUDIO`

## Important
Les deux providers restent `awaiting_official_api`. Ce patch ne prétend pas récupérer des données live.
L'ingestion des rounds sera activée uniquement après réception de la documentation officielle et des identifiants/API autorisés. Les statistiques sont descriptives, basées sur les rounds vérifiés déjà enregistrés, et ne prédiscono ny crash manaraka.
