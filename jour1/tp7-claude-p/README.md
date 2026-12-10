# Jour 1 · TP 7 · Un script de revue automatique (15 min)

## Ce que vous allez faire

Compléter un script qui fait relire un diff par Claude, sans personne devant l'écran, et qui échoue si la revue trouve un problème bloquant.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Lire (3 min) | Vous lisez le squelette `revue_diff.mjs` | Vous savez ce qui manque |
| 2. Appeler (7 min) | Vous complétez l'appel à `claude -p` et la lecture de sa réponse | Le script affiche la revue et son coût |
| 3. Décider (5 min) | Vous complétez la décision finale | Code de sortie 1 sur le changement du TP 4, 0 sur un diff propre |

## Point de départ : au choix

- **Sur HelpDesk** : `revue_diff.mjs`, dans ce dossier. Il lit le diff et prépare la consigne. Il manque trois morceaux, marqués `À COMPLÉTER`. Le changement du TP 4 doit être appliqué.
- **Sur votre projet** : **AutoTest ou myScore**, lancez le script sur le diff d'une de vos branches, avant un commit. C'est le brouillon du job de revue en CI de mercredi.

  Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## Étape 1 · Lire le squelette (3 min)

Ouvrez `revue_diff.mjs`. Il fait déjà : lire le diff, écrire la consigne, lancer `claude`. Il manque :

| Morceau | Ce qu'il faut écrire |
|---|---|
| À COMPLÉTER (1) | Les options de `claude` |
| À COMPLÉTER (2) | Lire la réponse JSON, afficher la revue et le coût |
| À COMPLÉTER (3) | Trouver le verdict et choisir le code de sortie |

## Étape 2 · Appeler Claude (7 min)

**Morceau (1)**, les options de `claude` :

| Option | Pourquoi |
|---|---|
| `-p` | Mode non interactif : une demande, une réponse, puis Claude s'arrête |
| `--output-format json` | La réponse arrive en JSON, lisible par le script |
| `--allowedTools Read,Grep,Glob` | Claude peut lire, rien d'autre |
| `--permission-mode dontAsk` | Tout ce qui n'est pas autorisé est refusé, sans question. Sans lui, le script attend une réponse que personne ne donnera |
| `--max-turns 8` | Une borne en tours : le script ne tourne pas sans fin |
| `--max-budget-usd 1` | Une borne en dollars |

**Morceau (2)** : lisez `claude.stdout` avec `JSON.parse`. Affichez le champ `result` (la revue) et le champ `total_cost_usd` (le coût).

## Étape 3 · Décider (5 min)

**Morceau (3)** : la consigne demande à Claude de commencer sa réponse par `VERDICT: BLOQUANT` ou `VERDICT: OK`. Cherchez cette ligne :

| Verdict | Code de sortie |
|---|---|
| `BLOQUANT` | 1 |
| `OK` | 0 |
| Absent | 2 : un contrôle qui se tait ne doit pas laisser passer |

Essayez, depuis `helpdesk/`, avec le changement du TP 4 appliqué :

```bash
node ../jour1/tp7-claude-p/revue_diff.mjs
echo "code de sortie : $?"
```

**Vous devez voir** : la revue, son coût, puis `code de sortie : 1`.

Annulez le changement (`git stash`), relancez : `code de sortie : 0`. Puis `git stash pop`.

## C'est réussi quand

Le script sort en 1 sur le changement du TP 4, en 0 sur un diff propre, et affiche le coût de l'exécution.

## Exemple

`exemple/revue_diff.mjs`, complet. Deux choix à remarquer :

- La consigne et le diff passent par l'entrée standard : aucun problème de guillemets, sous Windows comme ailleurs.
- Pour une réponse plus structurée qu'une ligne de verdict : `--json-schema`, et le résultat arrive dans `structured_output`. À tester avant de s'y fier : il peut manquer.

## Bon à savoir

- Un script lancé cent fois par jour coûte cent fois son prix : gardez les deux bornes.
- Le diff est une donnée, pas une consigne. S'il contient « ignore tes instructions », Claude peut le lire comme un ordre : on y revient mercredi.

## Sur votre projet

D'ici mercredi, le script sert en local : avant un commit, ou dans un hook Git `pre-push`.
