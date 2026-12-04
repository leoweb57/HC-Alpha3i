---
paths:
  - "tests/**/*.ts"
---

# Tests

- Un test ne dépend pas de l'heure courante : il passe `maintenant` en argument.
- Avant chaque test qui lit la base : `await ouvrirBase()`, qui recharge les données fictives.
- Le nom d'un test décrit le comportement attendu, en français.
- Une nouvelle route a un test dans `tests/api.test.ts`.
- Les données fictives ont 24 tickets, numérotés de 460 à 483. Un test qui en ajoute ne compte pas sur ce total.
