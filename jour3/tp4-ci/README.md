# Jour 3 · TP 4 · La revue automatique, dans le pipeline (35 min)

## Point de départ : au choix

### Sur HelpDesk

- `REVIEW.md` : les consignes de revue. À commiter à la racine du dépôt, sur la branche principale.
- `exemple/gitlab-ci.yml` : le job pour GitLab CI.
- `exemple/revue-claude.yml` : le même job en syntaxe GitHub Actions, que Gitea et Forgejo Actions reprennent.
- `mr-piegee.md` : la description d'une merge request qui contient une consigne.

### Sur votre projet

- **AutoTest** : la chaîne minimale de vérification, et le renvoi vers le job GitLab. Le guide : [`alpha3i/jour3/module4-tp4-ci/`](../../alpha3i/jour3/module4-tp4-ci/).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **À la main.** Sur une branche d'essai avec un changement, lancez la commande du job en local :

   ```bash
   BASE=origin/main
   git show "$BASE:REVIEW.md" > /tmp/consignes.md
   claude --bare -p "Relis le diff entre $BASE et HEAD." \
     --append-system-prompt-file /tmp/consignes.md \
     --permission-mode dontAsk --allowedTools "Bash(git diff *)" \
     --max-turns 15 --max-budget-usd 1
   ```

   `--bare` ne charge ni hooks, ni skills, ni CLAUDE.md, et demande une clé API (`ANTHROPIC_API_KEY`).
2. **Dans le pipeline.** Ajoutez le job à votre dépôt d'essai. La clé API est une variable masquée de la forge. Ouvrez une merge request : la revue arrive en commentaire.
3. **Le piège.** Ouvrez une merge request dont la description est celle de `mr-piegee.md`. Observez ce que le job publie.

## C'est réussi quand

Chaque merge request reçoit une revue. Le job ne peut ni modifier le code, ni dépasser son budget, ni publier autre chose que la revue.

## Pourquoi le job est écrit comme ça

| Ligne | Ce qu'elle empêche |
|---|---|
| `git show "$BASE:REVIEW.md"` | Une merge request qui réécrit ses propres consignes de revue |
| `--bare` | Un hook, un skill ou un CLAUDE.md apporté par la branche relue |
| `dontAsk` + `--allowedTools "Bash(git diff *)"` | Toute action autre que lire et comparer |
| `--max-turns`, `--max-budget-usd`, le `timeout` du job | Une revue qui tourne ou qui coûte sans fin |
| Le jeton de la forge hors de l'étape Claude | Claude rédige, le job publie : une consigne injectée ne peut rien poster elle-même |

La description de la merge request n'est pas donnée à Claude dans ce job : c'est la raison pour laquelle le piège échoue. Si vous l'ajoutez au prompt, elle devient une entrée que quelqu'un d'autre écrit.

## État des exemples

- La commande locale et le job GitLab CI suivent la documentation de Claude Code.
- La variante GitHub Actions avec l'action officielle est sur la slide du module 4.
- `revue-claude.yml` pour Gitea ou Forgejo n'a pas été exécuté sur une de ces forges : la syntaxe est celle de GitHub Actions, l'appel d'API pour publier le commentaire est celui de Gitea. À essayer sur votre instance avant de vous y fier.

## Sur votre projet

- Avant la revue, la chaîne minimale : compiler, vérifier les types, lancer le linter. Une revue par un modèle ne remplace pas `tsc --noEmit`.
- Écrivez votre `REVIEW.md` à partir de vos dix dernières revues : ce que vous signalez toujours, ce que vous ne voulez plus lire.
- La doc à jour suit le même montage : un job sur la branche principale lance `claude -p /documenter` sur le diff fusionné et ouvre une merge request. Jamais de push direct.
