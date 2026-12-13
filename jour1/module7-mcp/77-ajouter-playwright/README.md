# Slides 77 et 78 · Ajouter le serveur MCP local Playwright

Module 7 · Les serveurs MCP. Deux façons d'ajouter un serveur : la commande
`claude mcp add` (dans `commandes.sh`), ou le fichier `.mcp.json` à la racine
du projet, commité pour toute l'équipe.

## Le fichier `.mcp.json`

| Clé | Pour |
|---|---|
| `command`, `args`, `env` | Un serveur local (stdio) : le programme que Claude Code lance |
| `"type": "http"`, `url`, `headers` | Un serveur distant |

On peut écrire `${VARIABLE}` ou `${VARIABLE:-valeur par défaut}` dans
`command`, `args`, `env`, `url` et `headers`. Le jeton reste dans votre
environnement, jamais dans le fichier commité. Une variable absente sans valeur
par défaut : le fichier se charge quand même, avec un avertissement.

Le serveur `gitlab` de l'exemple suppose que votre instance GitLab expose un
serveur MCP à cette adresse : vérifiez dans votre version de GitLab (mardi,
module 4).

## Ce qui se passe au lancement

En session interactive, Claude Code demande votre accord avant d'utiliser un
serveur déclaré dans `.mcp.json`. En mode headless (`claude -p`), il le charge
sans demander.

## Les outils d'un serveur

Ils s'appellent `mcp__<serveur>__<outil>`, par exemple
`mcp__playwright__browser_navigate`. C'est ce nom qu'on met dans les
permissions (mardi, module 4).

## Bonus : Playwright sans fenêtre (headless)

Par défaut, le serveur Playwright ouvre une fenêtre de navigateur. L'option
`--headless` le fait tourner sans fenêtre. Elle se règle dans la déclaration
du serveur, pas dans `settings.json` :

```bash
claude mcp add playwright -- npx -y @playwright/mcp@latest --headless
```

ou, dans `.mcp.json` :

```json
"args": ["-y", "@playwright/mcp@latest", "--headless"]
```

Sans fenêtre, on peut demander des vérifications fonctionnelles en mode non
interactif (module 8), dans un script ou dans la CI (mercredi). Les outils du
serveur s'autorisent à l'avance, puisque personne ne répond aux demandes :

```bash
claude -p "Ouvre http://localhost:3000, crée un ticket critique, vérifie son badge" \
  --allowedTools "mcp__playwright"
```

Non testé en salle.

## À essayer

1. Copiez `.mcp.json` dans `helpdesk/` (retirez `gitlab` si vous n'avez pas de jeton).
2. Lancez `claude`, acceptez le serveur, puis `/mcp`.
3. « Ouvre http://localhost:3000 et liste les tickets affichés. »

Sources : [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), [Playwright MCP](https://github.com/microsoft/playwright-mcp).
