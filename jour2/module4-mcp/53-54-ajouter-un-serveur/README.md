# Slides 53 et 54 · Ajouter et configurer un serveur MCP

Module 4 · Les serveurs MCP. Les commandes des slides (`commandes.sh`), et le
fichier `.mcp.json` équivalent, à commiter pour l'équipe.

## Commande ou fichier ?

| | `claude mcp add` | `.mcp.json` |
|---|---|---|
| Pour qui | Vous (portée `local` ou `user`) | L'équipe (portée `project`) |
| Les secrets | Dans votre configuration locale | Jamais dans le fichier : `${VARIABLE}` |
| Accord | Aucun | Claude Code demande votre accord la première fois, en session |

`claude mcp add -s project …` écrit lui-même dans `.mcp.json`.

## Les variables dans `.mcp.json`

`${GITHUB_TOKEN}` est lu dans votre environnement au lancement.
`${GITLAB_URL:-https://gitlab.exemple.fr}` prend une valeur par défaut si la
variable n'existe pas. Cela marche dans `command`, `args`, `env`, `url` et
`headers`.

Une entrée avec `url` mais sans `type` est une erreur de configuration.

## Les adresses

Les adresses de GitLab, GitHub et Notion sont celles des slides. Vérifiez celle
de votre GitLab : le serveur MCP dépend de la version et de l'édition de votre
instance. Les adresses `exemple.fr` et `serveur-meteo` sont fictives.

Source : [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp).
