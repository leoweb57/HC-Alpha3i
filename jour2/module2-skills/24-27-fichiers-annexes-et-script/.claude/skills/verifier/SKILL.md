---
name: verifier
description: Vérifie le code modifié avant un commit — linter, règles de GUIDELINES.md, tests, couverture, retours classés par gravité. À utiliser quand on demande de vérifier ou de relire ses changements, ou « est-ce que c'est bon ? » avant un commit.
argument-hint: "[dossier] [--ui]"
allowed-tools: Bash(git status *) Bash(git diff *) Bash(npx eslint *) Bash(npx vitest *) Bash(node *couverture.mjs *)
---

# Vérifier le code modifié

Arguments reçus : « $ARGUMENTS ».
Un chemin limite la vérification à ce dossier. `--ui` ajoute l'étape 6. Sans argument : tout ce qui a changé.

## 1. Ce qui a changé

!`git status --short`

!`git diff HEAD`

Vérifie uniquement ces changements. S'il n'y en a aucun, dis-le et arrête-toi.

## 2. Le linter

Lance `npx eslint` sur les fichiers `.ts` modifiés uniquement.

## 3. La guideline

Lis GUIDELINES.md. Pour chaque écart : le numéro de la règle, le fichier, la ligne.
Ne signale pas ce que le linter a déjà signalé.

## 4. Les tests

Lance d'abord les fichiers de test qui couvrent les fichiers modifiés, puis `npx vitest run`.
Un test rouge est un retour « bloquant ». Ne modifie aucun test.

## 5. La couverture

Sans chemin : `node "${CLAUDE_SKILL_DIR}/scripts/couverture.mjs" --seuil 80 --modifies`
Avec un chemin : `node "${CLAUDE_SKILL_DIR}/scripts/couverture.mjs" --seuil 80 --dossier <chemin>`
Une ligne ECHEC est un retour « bloquant » : recopie-la telle quelle. N'ouvre pas le rapport complet.

## 6. L'interface, seulement avec --ui

Avec le serveur MCP Playwright : ouvre http://localhost:3000, crée un ticket, vérifie qu'il apparaît
dans la liste avec le bon badge. Si le serveur MCP ou l'appli ne répond pas, dis-le : ne devine pas.

## 7. Les retours

Suis le format de [format-retours.md](format-retours.md). En cas de doute sur une gravité : [exemples.md](exemples.md).

Termine par la question, avec les bons nombres :
« N bloquants, M à corriger, P remarques. Je corrige, ou vous corrigez ? »

N'écris aucun fichier avant la réponse.
