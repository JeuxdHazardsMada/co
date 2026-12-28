# AVIATOR PREDICTOR PRO — Étape 1

Base de projet indépendante pour Web App + future application Android.

## Périmètre
- Frontend React + Vite
- Backend Node.js + Express
- Préparation Supabase/PostgreSQL
- Architecture d'adaptateurs séparés pour SPRIBE, STUDIO, BET261, 1XBET et FLASHBET
- Interface bilingue français / malagasy
- Accès public et espace administrateur (authentification à implémenter à l'étape dédiée)

## Important
Cette étape ne contient aucune API de bookmaker ni aucun moteur capable de connaître le prochain crash.
Les analyses futures devront utiliser des résultats authentiques et autorisés. Les statistiques historiques ne garantissent pas le multiplicateur du prochain round.

## Démarrage
### Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
API locale : http://localhost:4000

### Frontend
```bash
cd client
npm install
npm run dev
```
Frontend : http://localhost:5173

## Étapes suivantes
2. Interface dashboard premium et navigation bilingue.
3. Modules SPRIBE / STUDIO et historique.
4. Connexion des sources autorisées via API adapters.
5. Authentification, rôles public/admin et sécurité.
6. Android avec Capacitor, tests et déploiement.
