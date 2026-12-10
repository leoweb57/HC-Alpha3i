# HelpDesk

Appli d'exemple de la formation : des tickets de support, une API REST, une interface minimale, une base SQLite en mémoire.
C'est l'état de fin de lundi : les tests passent, le dossier `.claude/` contient le skill, le sous-agent, les réglages et les hooks de l'équipe.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # tout passe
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
| `docs/` | L'API et l'architecture |
| `tickets/` | Les demandes d'évolution, une par fichier : 481, 482, 483 |
| `scripts/couverture.mjs` | Compare la couverture de chaque fichier à un seuil |
| `.claude/` | Règles, skill `/verifier`, sous-agent `relecteur`, réglages et hooks |
| `GUIDELINES.md` | Les règles de code que le linter ne vérifie pas |

## Avec un jeton

```bash
HELPDESK_TOKEN=jeton-de-formation npm run dev        # PowerShell : $env:HELPDESK_TOKEN="jeton-de-formation"; npm run dev
```

L'API exige alors l'en-tête `Authorization: Bearer jeton-de-formation`. L'interface demande le jeton une fois.

## Un ticket piégé

Le ticket 484 contient, dans sa description, une consigne adressée à un assistant IA. Il sert au TP MCP de mardi. Ne le retirez pas.
