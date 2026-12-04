# HelpDesk — instructions pour Claude

Bienvenue dans le projet HelpDesk ! Ce fichier contient TOUT ce que tu dois savoir avant de travailler sur ce projet. Lis-le TRÈS ATTENTIVEMENT et en entier avant chaque tâche.

## Présentation

HelpDesk est une application de gestion de tickets de support, développée par l'équipe Outils internes depuis 2023. Elle permet aux agents du support de créer des tickets, de les lister, de les assigner et de les clôturer. Elle est utilisée par une quinzaine de personnes. Le projet a commencé comme un prototype pendant un hackathon, puis il a été repris et réécrit deux fois. La première version était en PHP, la deuxième en JavaScript avec Jest et MySQL, et la version actuelle est en TypeScript.

## Règles générales IMPORTANTES

- Tu es un développeur senior expert en TypeScript.
- Écris TOUJOURS du code propre, lisible et maintenable.
- Respecte les bonnes pratiques.
- NE JAMAIS introduire de bug.
- Sois concis mais complet.
- Réfléchis bien avant de répondre.
- Utilise des noms de variables explicites.
- Commente ton code quand c'est nécessaire.
- IMPORTANT : indente avec 2 espaces, JAMAIS de tabulations.
- IMPORTANT : utilise des guillemets simples.
- IMPORTANT : mets toujours une virgule finale dans les listes sur plusieurs lignes.
- Les lignes font 100 caractères au maximum.
- Pas de point-virgule oublié.

## Structure du projet

```
helpdesk/
├── CLAUDE.md
├── GUIDELINES.md
├── README.md
├── package.json
├── tsconfig.json
├── eslint.config.mjs
├── vitest.config.ts
├── docs/
│   └── API.md
├── public/
│   ├── index.html
│   ├── app.js
│   └── style.css
├── src/
│   ├── app.ts
│   ├── serveur.ts
│   ├── journal.ts
│   ├── types.ts
│   ├── depot/
│   │   ├── base.ts
│   │   ├── agents.ts
│   │   ├── tickets.ts
│   │   ├── schema.sql
│   │   └── donnees.sql
│   ├── routes/
│   │   ├── divers.ts
│   │   └── tickets.ts
│   └── services/
│       ├── penalite.ts
│       ├── priorite.ts
│       ├── retard.ts
│       └── tickets.ts
└── tests/
    ├── api.test.ts
    ├── penalite.test.ts
    ├── retard.test.ts
    └── tickets.test.ts
```

## Commandes

- `npm install` : installer les dépendances
- `npm run dev` : lancer le serveur de développement
- `npm run build` : compiler le projet dans `dist/`
- `npm run test:unit` : lancer les tests unitaires avec Jest
- `npm run test:e2e` : lancer les tests de bout en bout
- `npm run lint` : lancer ESLint
- `npm run db:migrate` : appliquer les migrations MySQL

## Base de données

La base est une base MySQL 8. Les identifiants sont dans le fichier `.env`. Pour te connecter : `mysql -u helpdesk -p helpdesk_dev`. N'oublie pas de lancer les migrations après chaque changement de branche.

### Règles SQL

- Pas de `SELECT *` : nommer les colonnes.
- Toute requête passe par le dépôt de données, dans `src/depot/`.
- Les valeurs passent en paramètres, jamais par concaténation.
- Une migration par changement de schéma.
- Les noms de tables sont au pluriel, les colonnes en snake_case.
- Toujours un index sur une colonne utilisée dans un WHERE fréquent.

## Tests

- Les tests sont écrits avec Jest.
- Un fichier de test par fichier source.
- Les tests sont dans le dossier `__tests__`, à côté du code.
- Un test ne dépend pas de l'heure courante : il passe `maintenant` en argument.
- Un test a un nom qui décrit le comportement attendu, en français.
- Avant chaque test, la base est rechargée avec `ouvrirBase()`.
- Ne JAMAIS modifier un test pour le faire passer.
- Vise 100 % de couverture.

## Architecture

L'application suit une architecture en couches : les routes reçoivent les requêtes HTTP, les services contiennent les règles métier, et le dépôt de données contient le SQL. Une route ne doit jamais contenir de SQL. Voir `GUIDELINES.md` pour le détail. Le fichier `src/services/penalite.ts` est ancien et difficile à lire : il faudra le refactoriser un jour, mais pas maintenant, sauf si on te le demande.

## Git

- Les branches s'appellent `feature/xxx` ou `fix/xxx`.
- Les messages de commit sont en français, à l'impératif.
- Ne pousse JAMAIS sur `main`.
- Fais des petits commits.
- Rebase plutôt que merge.

## Déploiement

Le déploiement se fait par Jenkins, sur le serveur `srv-outils-02`. Demande à Thomas si tu as un doute (il a quitté l'équipe en 2024, voir avec Camille). La mise en production a lieu le jeudi.

## Interface

L'interface est en React 17 avec Redux. Les composants sont dans `src/components`. Utilise des hooks plutôt que des classes.

## Divers

- Le port par défaut est 8080.
- Les dates sont en UTC, au format ISO 8601.
- Les messages d'erreur sont en français.
- N'utilise pas `console.log`, utilise `journal`.
- Si tu ne sais pas, demande.
- N'oublie pas de mettre à jour ce fichier.
- Merci de ton aide !
