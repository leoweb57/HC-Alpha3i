# Slide 55 · GitLab CI : le job de revue

Module 4 · Scénario 2 · La CI. Le job de la slide, complet et commenté, dans
`.gitlab-ci.yml`.

## Ce que le fichier ajoute à la slide

| Ajout | Pourquoi |
|---|---|
| `image`, `before_script` | Installer Claude Code et `glab` dans le conteneur |
| `timeout: 20m` | Une borne de temps côté GitLab |
| `GIT_DEPTH: "0"` | La branche cible doit être dans l'historique pour le diff |
| `--max-turns`, `--max-budget-usd` | Les bornes du TP 3 |
| `--bare` | En CI, on ne charge pas ce que la merge request elle-même pourrait apporter (hooks, serveurs MCP) |
| `env -u GITLAB_TOKEN` | Claude n'a pas le jeton qui publie : seul le job publie |
| `artifacts` | La revue reste lisible dans le job |

Avec `--bare`, `CLAUDE.md` n'est pas chargé : les consignes passent toutes par
`REVIEW.md`. Et `--bare` n'utilise que `ANTHROPIC_API_KEY` pour se connecter.

## Le déclencher sur un commentaire

La documentation GitLab décrit aussi un déclenchement par `@claude` dans un
commentaire : un webhook « Comments » appelle l'API de déclenchement de
pipeline avec des variables `AI_FLOW_*`. Ce montage, maintenu par GitLab, est
en bêta.

Le TP 4 (`tp4-ci/exemple/gitlab-ci.yml`) contient le même job.

Source : [Claude Code GitLab CI/CD](https://code.claude.com/docs/en/gitlab-ci-cd).
