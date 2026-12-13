---
# ─── En-tête YAML du skill ───────────────────────────────────────────────
# Seule la description est vraiment utile : c'est elle que Claude lit pour
# décider seul de charger le skill. Tous les autres champs sont facultatifs.

# Le nom de la commande : /verifier. Par défaut, le nom du dossier.
name: verifier

# Ce que fait le skill, et quand l'utiliser. Description + when_to_use :
# 1 536 caractères au plus dans la liste des skills.
description: Vérifie le code modifié avant un commit. À utiliser quand on demande une vérification ou une relecture des changements.

# Des formulations qui doivent déclencher le skill, ajoutées à la description.
when_to_use: « vérifie », « relis mes changements », « c'est bon pour commiter ? »

# Les outils permis sans demander, une fois le skill lancé. Ici : lire l'état
# Git et lancer eslint. Le reste suit vos permissions habituelles.
allowed-tools: Bash(git status *) Bash(git diff *) Bash(npx eslint *)

# Les champs suivants existent ; ils sont laissés en commentaire.
# disable-model-invocation: true   # Claude ne le charge plus seul : seulement /verifier
# user-invocable: false            # l'inverse : caché du menu /, Claude seul le charge
# argument-hint: "[fichier]"       # l'aide affichée après /verifier
# arguments: [fichier]             # nomme les arguments : $fichier dans le texte
# model: sonnet                    # le modèle du tour lancé par /verifier
# effort: high                     # low, medium, high, xhigh, max
# context: fork                    # s'exécute dans un sous-agent, au propre
# agent: Explore                   # le type de sous-agent, avec context: fork
# paths: "src/**"                  # ne se propose que pour ces fichiers
# shell: bash                      # ou powershell, pour les lignes !`…`
# disallowed-tools: Write          # outils retirés pendant le skill
---

# Vérifier le code modifié

## 1. Ce qui a changé

<!-- Pour le lecteur humain : les deux lignes suivantes sont exécutées AVANT
que Claude ne lise le skill, et leur sortie remplace la ligne. Claude reçoit le
diff tout fait. Si une commande échoue, le skill ne se lance pas. -->

!`git status --short`
!`git diff`

Ne regarde rien d'autre que ces changements.

## 2. Le linter

Lance `npx eslint` sur les fichiers modifiés uniquement, pas sur tout le projet.

## 3. La guideline

Compare chaque changement à `GUIDELINES.md`. Pour chaque écart, cite la règle
et la ligne concernée.

## 4. Les retours

Une liste courte, en trois niveaux :

- **bloquant** : casse un comportement ou une règle de `GUIDELINES.md` ;
- **à corriger** : un écart qui ne casse rien ;
- **remarque** : à discuter.

Termine par la question : « Je corrige, ou vous corrigez ? ».
N'écris aucun fichier avant la réponse.
