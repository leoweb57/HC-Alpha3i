# HelpDesk

Appli d'exemple de la formation : des tickets de support, une API REST, une interface minimale, une base SQLite en mémoire.
Elle contient des défauts volontaires. Ne la prenez pas comme modèle.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # deux tests échouent : c'est voulu
npm run lint
```

Node 20 ou plus. Aucune base à installer : les données fictives sont rechargées à chaque démarrage.

## Ce qu'il y a dedans

| Dossier | Rôle |
|---|---|
| `src/routes/` | Les routes HTTP |
| `src/services/` | Les règles métier : retard, priorité, pénalités |
| `src/depot/` | Le SQL, le schéma, les données fictives |
| `public/` | L'interface web |
| `tests/` | Les tests Vitest |
| `docs/API.md` | La documentation de l'API (datée) |
| `GUIDELINES.md` | Les règles de code que le linter ne vérifie pas |
