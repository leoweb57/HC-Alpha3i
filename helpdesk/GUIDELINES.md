# Règles de code de HelpDesk

Ce que le linter ne vérifie pas. Chaque règle a un numéro : citez-le dans une revue.

## Architecture

- **G1.** Trois couches : `routes` → `services` → `depot`. Une route ne contient ni règle métier, ni SQL.
- **G2.** Tout le SQL est dans `src/depot/`. Les valeurs passent en paramètres (`?`), jamais par concaténation.
- **G3.** Pas de `SELECT *` : nommer les colonnes.

## Erreurs et journal

- **G4.** Une erreur prévue se lève avec `ErreurMetier(code, message)`. La réponse a la forme `{ "erreur": "…" }`.
- **G5.** Pas de `console.log` : utiliser `journal(evenement, details)`.
- **G6.** Aucune donnée personnelle dans le journal : ni e-mail, ni nom de client.

## Tests

- **G7.** Une nouvelle route a un test dans `tests/api.test.ts`. Une nouvelle règle métier a un test de service.
- **G8.** Un test ne dépend pas de l'heure courante : il passe `maintenant` en argument.

## Nommage

- **G9.** Le vocabulaire du métier reste en français : ticket, agent, priorité, clôture, retard.
- **G10.** Les messages d'erreur sont en français, lisibles par un agent du support.
