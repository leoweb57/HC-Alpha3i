---
name: conventions-tests
description: Conventions de test de HelpDesk. Connaissance de fond pour les agents qui écrivent des tests.
user-invocable: false
---

# Conventions de test

- Vitest. Un fichier par service dans `tests/`, les routes dans `tests/api.test.ts`.
- Un test ne dépend pas de l'heure courante : il passe `maintenant` en argument.
- Avant chaque test qui lit la base : `await ouvrirBase()`, qui recharge les données fictives.
- Le nom d'un test décrit le comportement attendu, en français.
- Les données fictives ont 25 tickets, numérotés de 460 à 484. Un test ne compte pas sur ce total s'il ajoute des tickets.
- Un cas « étant donné, quand, alors » de la spec donne un test, pas trois.
