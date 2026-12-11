# Slides 79 et 80 · Claude Code sans interaction

Module 8 · `claude -p`. Le script de la slide 80, complet : il relit le diff de
la branche, enregistre la réponse en JSON, affiche la revue et ce qu'elle a
coûté, et sort en erreur si Claude n'a pas fini normalement.

| Fichier | Contenu |
|---|---|
| `relire-diff.sh` | Le script, avec chaque option commentée |
| `package-json-extrait.json` | La même chose en script npm : `npm run relire` |

## Les codes de sortie

`claude -p` sort en 0 si tout s'est bien passé, autrement sinon. Une erreur
pendant le travail (pas de connexion, par exemple) est écrite dans le résultat,
sur stdout. Le script lit en plus `subtype` : `success`, ou la raison de
l'arrêt (le nombre de tours, le budget…).

## Ce que `claude -p` charge

Sans `--bare`, il charge tout ce qu'une session charge : `CLAUDE.md`, les
skills, les agents, les hooks et les serveurs MCP du projet. Dans un dépôt que
vous ne connaissez pas, c'est un risque : `--bare` ne charge rien de tout cela
(il faut alors une `ANTHROPIC_API_KEY`).

## À essayer

Dans `helpdesk/`, sur une branche avec un commit : `bash relire-diff.sh main`.

Source : [Run Claude Code programmatically](https://code.claude.com/docs/en/headless).
