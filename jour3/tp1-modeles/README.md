# Jour 3 · TP 1 · Trois réglages, une tâche (30 min)

## Point de départ : au choix

### Sur HelpDesk

Trois groupes, la même tâche, le même point de départ : le ticket `helpdesk-jours2-3/tickets/481.md` (refactoriser le calcul des pénalités).

| Groupe | Réglage | Commande |
|---|---|---|
| A | Sonnet | `/model sonnet` |
| B | Sonnet, advisor Opus | `/model sonnet` puis `/advisor opus` |
| C | Opus | `/model opus` |

### Sur votre projet

- **Une tâche déjà faite à la main** : par exemple le portage d'une fonction de `UFonctionsPures.pas`, ou l'analyse d'une issue : vous savez juger le résultat.

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Lancer.** Depuis un dépôt propre (`git status` vide), dans `helpdesk-jours2-3/`. `/clear`, votre réglage, puis le prompt de `tache.md`, copié sans le modifier.
2. **Relever.** À la fin : `/usage` (le coût, la durée), le nombre de tours annoncé par `/goal`, le résultat de `npm test`, vos reprises à la main. Remplissez `fiche-releve.md`.
3. **Décider.** En groupe : le réglage par défaut de l'équipe, et celui des cas difficiles.

Pour refaire un essai : `git stash -u` (ou `git checkout . && git clean -fd tests`), `/clear`, et on repart du même commit.

## C'est réussi quand

La fiche est remplie pour les trois réglages, et vous choisissez sur des chiffres.

## Ce que le protocole impose

- Même départ : un commit, pas « à peu près le même état ».
- Même prompt : copié, pas réécrit de mémoire.
- `/clear` avant chaque essai : `/usage` repart de zéro, le contexte aussi.
- Un essai ne prouve rien : si deux réglages sont proches, refaites-en un.

Le moins cher est celui qui réussit sans que vous repassiez derrière.

## Sur votre projet

- Prenez une tâche que vous avez déjà faite à la main : vous savez juger le résultat.
- Si vous avez un outil qui appelle Claude par l'Agent SDK ou l'API : changez le modèle d'une seule étape, rejouez la même entrée, comparez la sortie et le coût relevé par étape.
