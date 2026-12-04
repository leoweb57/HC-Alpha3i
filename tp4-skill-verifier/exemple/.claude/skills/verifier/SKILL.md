---
name: verifier
description: Vérifie le code modifié avant un commit — linter, règles de GUIDELINES.md, retours classés par gravité. À utiliser quand on demande de vérifier ou de relire ses changements, ou « est-ce que c'est bon ? » avant un commit.
allowed-tools: Bash(git status *) Bash(git diff *) Bash(npx eslint *)
---

# Vérifier le code modifié

## 1. Ce qui a changé

!`git status --short`

!`git diff HEAD`

Vérifie uniquement ces changements. Ne regarde rien d'autre, sauf pour comprendre une ligne modifiée.
S'il n'y a aucun changement, dis-le et arrête-toi.

## 2. Le linter

Lance `npx eslint` sur les fichiers `.ts` modifiés uniquement. Une erreur du linter est un retour « à corriger ».

## 3. La guideline

Lis GUIDELINES.md. Compare chaque changement aux règles G1 à G10.
Pour chaque écart, cite le numéro de la règle, le fichier et la ligne.
Ne signale pas ce que le linter a déjà signalé.

## 4. Les retours

Rends une liste courte, dans cet ordre :

- **Bloquant** : un bug, une faille, une règle d'architecture violée (G1 à G4).
- **À corriger** : une erreur du linter, une autre règle de la guideline.
- **Remarque** : une amélioration possible, deux au plus.

Une ligne par retour : `fichier:ligne — le problème — la règle`.

Termine par cette question, avec le bon nombre :
« N problèmes trouvés. Je corrige automatiquement, ou vous corrigez à la main ? »

N'écris aucun fichier avant la réponse.
