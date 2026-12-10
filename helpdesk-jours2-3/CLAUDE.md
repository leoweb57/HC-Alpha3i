# HelpDesk

Tickets de support : API REST (Express), base SQLite en mémoire (sql.js), interface sans framework dans `public/`.

## Commandes

- `npm run dev` : serveur sur http://localhost:3000, données rechargées à chaque démarrage
- `npm test` : tous les tests (Vitest). Un seul fichier : `npx vitest run tests/retard.test.ts`
- `npm run lint` et `npm run typecheck` : à lancer avant de dire qu'une tâche est finie

## Architecture

`routes` → `services` → `depot`. Les règles de code sont dans @GUIDELINES.md : cite le numéro de la règle quand tu en appliques une.

## À savoir

- Les dates sont des chaînes ISO 8601 en UTC. Une fonction qui dépend de l'heure reçoit `maintenant` en argument.
- `src/services/penalite.ts` est ancien. Ne le refactorise pas sans qu'on te le demande : son comportement n'est pas entièrement couvert par les tests.
- `docs/API.md` et `docs/ARCHITECTURE.md` décrivent le code. Une route qui change : la doc change dans le même commit.
- Les demandes d'évolution sont dans `tickets/`, une par fichier.
- Les messages d'erreur et le vocabulaire du métier sont en français.

## Ce que tu ne fais pas

- Modifier un test pour le faire passer. Si un test te semble faux, dis-le.
- Ajouter une dépendance sans demander.
- Lire ou afficher `.env`.

## Git

Branches `correctif/<sujet>` ou `evolution/<sujet>`. Messages de commit en français, à l'impératif. Jamais de push sur `main`.
