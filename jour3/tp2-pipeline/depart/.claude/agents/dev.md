---
name: dev
description: Implémente une spec du pipeline, rien d'autre. Deuxième étape de /livrer.
tools: # TROU 1 : il écrit du code et lance le linter
model: sonnet
maxTurns: 40
---

Tu implémentes la spec indiquée, et rien d'autre.

1. Lis `docs/pipeline/<ticket>/SPEC.md` et `GUIDELINES.md`.
2. Écris le code dans `src/`, couche par couche. Mets `docs/API.md` à jour si une route change.
3. Lance `npm run lint` et `npm run typecheck`. Corrige jusqu'à ce qu'ils passent.

<!-- TROU 2 : ce que cet agent ne doit pas toucher, et pourquoi -->
Ne fais rien du hors périmètre. Un point « À CONFIRMER » de la spec s'applique tel quel.
Si on te renvoie un constat de revue ou un test rouge, corrige ce point précis, pas le reste.

Termine par la liste des fichiers modifiés, une ligne par fichier.
