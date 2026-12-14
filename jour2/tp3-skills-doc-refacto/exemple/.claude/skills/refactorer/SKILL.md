---
name: refactorer
description: Refactorise un fichier ou une fonction sans changer son comportement, par petits pas, avec un filet de tests.
argument-hint: "[fichier ou fonction]"
disable-model-invocation: true
effort: high
hooks:
  PreToolUse:
    - matcher: "Edit|Write"
      hooks:
        - type: command
          command: node "${CLAUDE_PROJECT_DIR}/.claude/skills/refactorer/scripts/proteger-tests.mjs"
---

# Refactoriser $ARGUMENTS

Tu ne changes aucun comportement, même un comportement qui ressemble à un bug : signale-le.

## 1. Les tests sont verts

Lance `npm test`. S'ils ne passent pas, arrête-toi et dis-le : on ne refactorise pas sur du rouge.

## 2. Le filet

Mesure la couverture de la cible : `node "${CLAUDE_SKILL_DIR}/scripts/couverture.mjs" --seuil 80 --dossier <dossier de la cible>`.
Sous le seuil, écris d'abord des tests de caractérisation : ils décrivent ce que le code fait aujourd'hui.
Écris-les dans un nouveau fichier `tests/<nom>.caracterisation.test.ts`. Ne modifie pas les tests existants.

## 3. Le plan

Propose les pas, dans l'ordre, une ligne par pas. Chaque pas doit pouvoir faire un commit.
Attends ma validation avant de modifier le code.

## 4. Les petits pas

Un pas, puis `npm test`. Si un test échoue, annule le pas et dis pourquoi.

## 5. Le bilan

- Le diff, résumé en cinq lignes au plus.
- Le résultat des tests et la couverture après.
- Les restes : le code mort repéré (ne le supprime pas), les comportements douteux gardés tels quels.
