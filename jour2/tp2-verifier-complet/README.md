# Jour 2 · TP 2 · Enrichir /verifier (25 min)

## Point de départ : au choix

### Sur HelpDesk

`helpdesk-jours2-3/.claude/skills/verifier/SKILL.md` : le skill de lundi, quatre étapes. Le script `helpdesk-jours2-3/scripts/couverture.mjs` est fourni.

### Sur votre projet

- **AutoTest** : enrichissez le `/verifier` écrit lundi pour le service d'agents. Le guide : [`alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md`](../../alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md).
- **Analyse d'écarts** : votre prompt du TP 1 devient un skill : `/analyse-ecarts <dossier du besoin>`.

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Ajouter.** Deux étapes : les tests, puis la couverture avec le script et un seuil de 80 %. Copiez le script dans `scripts/` à côté du `SKILL.md`, et appelez-le par `${CLAUDE_SKILL_DIR}`.
2. **Paramétrer.** Un argument : le dossier à vérifier (`/verifier src/services`). Un binôme sur deux ajoute l'option `--ui`, qui ouvre l'interface avec Playwright.
3. **Alléger.** Sortez le format des retours et les exemples dans deux fichiers annexes, que le skill ne lit que s'il en a besoin.

Pour essayer : `git apply jour2/tp1-prompts/changement.patch` (si ce n'est pas déjà fait), puis `/verifier`.

## C'est réussi quand

- `/verifier` signale un fichier sous le seuil, sur une ligne `ECHEC`, sans ouvrir le rapport de couverture.
- Le `SKILL.md` tient sur une page.

## Pourquoi un script

| Sans script | Avec le script |
|---|---|
| Claude lit le rapport complet : des centaines de lignes dans le contexte | Quatre lignes |
| Une estimation, qui change d'une fois à l'autre | Un calcul, toujours le même |
| « La couverture semble correcte » | Un code de sortie |

Dans le skill, le seuil informe. Pour l'imposer : un hook `Stop` ou la CI (mercredi).

## Exemple

`exemple/.claude/skills/verifier/` : le `SKILL.md`, deux annexes, le script. À adapter : chaque étape est une commande que vous pouvez remplacer.

## Sur votre projet

- Votre prompt du TP 1 devient un skill avec arguments : `/parametrage <client> <module>`, `/analyse-ecarts <dossier du besoin>`.
- Le script de couverture lit `coverage/coverage-summary.json` (format Istanbul, produit par Vitest, Jest, Karma). Pour un autre outil, gardez la sortie (`ECHEC`, `OK`, une ligne de bilan, un code de sortie) et changez la lecture.
- Pas de mesure de couverture ? L'étape devient : « chaque fichier modifié a un fichier de test modifié ». Un script de dix lignes sur `git diff --name-only`.
