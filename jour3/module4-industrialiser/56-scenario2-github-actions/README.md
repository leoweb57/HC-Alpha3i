# Slide 56 · GitHub Actions : la revue à chaque PR

Module 4 · Scénario 2 · La CI. Deux workflows, à placer dans
`.github/workflows/` :

| Fichier | Qui fait la revue |
|---|---|
| `claude-code-review.yml` | Le plugin officiel `code-review`, par l'action `anthropics/claude-code-action`. C'est l'exemple de la slide, repris de la documentation |
| `relecteur-maison.yml` | Votre relecteur : `claude -p` avec votre `REVIEW.md`, comme le job GitLab de la slide 55 |

## Les entrées de l'action

| Entrée | Rôle |
|---|---|
| `anthropic_api_key` ou `claude_code_oauth_token` | La connexion : clé API, ou abonnement (`claude setup-token`) |
| `prompt` | La consigne, ou un skill (`/plugin:skill`). Sans `prompt`, l'action attend `@claude` dans un commentaire |
| `plugin_marketplaces`, `plugins` | Installer un plugin avant de lancer |
| `claude_args` | Les options du CLI : `--allowedTools`, `--max-turns`, `--model`… |
| `settings` | Des réglages Claude Code, en JSON |
| `trigger_phrase` | Le mot qui déclenche, `@claude` par défaut |
| `github_token` | Un autre jeton que celui de l'application Claude |

## Ce qu'il faut savoir

- L'application GitHub « Claude » doit être installée sur le dépôt.
- Sur un dépôt public, GitHub ne donne pas les secrets aux PR venues d'un
  fork : la revue ne tourne que pour les branches du dépôt.
- Le plugin saute les brouillons, les PR fermées, celles qui ont déjà un
  commentaire de Claude, et celles qu'il juge sans enjeu.
- Le plugin officiel suit ses propres étapes : pour vos consignes, la variante
  maison, ou le service géré Code Review (slide 57) qui lit `REVIEW.md`.

Source : [Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions).
