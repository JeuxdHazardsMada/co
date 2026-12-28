# API adapters

Créer un adaptateur par fournisseur, après réception de sa documentation officielle et des autorisations nécessaires.

Contrat conseillé :
- `healthCheck()`
- `fetchRecentRounds({ limit })`
- `normalizeRound(payload)`

Ne pas inventer d'endpoint, de clé API ou de données. Ne jamais placer une clé secrète dans le frontend.
