---
name: documenter
description: Met à jour la documentation d'un module à partir du code. Pour « documente », « mets la doc à jour », ou après un changement de route ou de règle métier.
when_to_use: Quand on dit « on livre ce soir ».
argument-hint: "[dossier]"
allowed-tools: Bash(git status *) Bash(git diff *)
context: fork
agent: general-purpose
background: true
---

# Mettre la documentation à jour

Fichiers modifiés, commités ou non :

!`git status --short`

Dossier demandé : « $ARGUMENTS » (vide : les fichiers modifiés ci-dessus).

1. Lis le code du dossier. N'écris que ce que le code prouve.
2. Mets à jour la documentation existante dans `docs/`. Ne la réécris pas : le diff de doc doit se relire en deux minutes.
3. Suis la structure de [gabarit-doc.md](gabarit-doc.md) pour toute nouvelle section.
4. Termine le fichier par une section « À vérifier par un humain » : ce que le code ne prouve pas, une intention, une règle qui ressemble à un oubli.

Si la documentation est déjà juste, dis-le et ne modifie rien.

Termine par la liste des fichiers de doc modifiés, et ce qui a changé dans chacun : une ligne par fichier.
