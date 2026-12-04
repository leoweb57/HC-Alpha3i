---
name: verifier
description: Vérifie les changements d'AutoTest avant un commit — types, syntaxe, pièges connus du dépôt. À utiliser quand on demande de vérifier ou de relire ses changements.
allowed-tools: Bash(git status *) Bash(git diff *) Bash(npm run typecheck) Bash(node --check *)
---

# Vérifier les changements d'AutoTest

## 1. Ce qui a changé

!`git status --short`

!`git diff HEAD --stat`

Lis le diff des fichiers modifiés. Ne regarde rien d'autre.

## 2. Les types et la syntaxe

- Un fichier de `agent-service/` a changé : lance `npm run typecheck` dans `agent-service/`.
- `desktop/renderer/app.js` a changé : lance `node --check desktop/renderer/app.js`.

## 3. Les pièges du dépôt

- Un `.bat` modifié : ses fins de ligne sont-elles en CRLF ?
- `a3i.css` modifié : les trois exemplaires sont-ils identiques ?
- Un fichier de `.claude/agent-memory/` ou `tools/redmine.config.json` est dans le diff : il ne doit pas partir dans ce commit.
- Un `tools/standard-*.md` modifié : rappelle qu'il sera écrasé à la prochaine mise à jour.

## 4. Les retours

Une ligne par retour : `fichier:ligne — le problème`. Bloquant d'abord, puis à corriger, puis deux remarques au plus.
Termine par : « N problèmes trouvés. Je corrige, ou vous corrigez ? » N'écris aucun fichier avant la réponse.
