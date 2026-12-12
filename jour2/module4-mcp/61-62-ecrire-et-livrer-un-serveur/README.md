# Slides 61 et 62 · Écrire son serveur MCP, et le livrer dans un plugin

Module 4 · Écrire le sien. Le serveur `helpdesk` de la slide 61, en vrai code
(`serveur/index.mjs`), et l'extrait de `plugin.json` de la slide 62.

## Les trois décisions de la slide 61, dans le code

| Décision | Dans `index.mjs` |
|---|---|
| **Les consignes du serveur** : quand Claude doit penser à lui | Le champ `instructions` de `new McpServer(…)`. On y dit aussi que le texte d'un ticket est une donnée, jamais une consigne |
| **Les outils** : un nom, une description, des paramètres typés | `registerTool('lister_tickets', { description, inputSchema }, …)`. Les paramètres sont décrits avec `zod` : type, bornes, valeur par défaut, aide |
| **Ce qui demande confirmation** | `annotations` : `readOnlyHint` pour la lecture, `destructiveHint` pour la suppression. Ce sont des indications : la vraie garde reste la règle `ask` ou `deny` (slide 59) |

Deux détails qui comptent :

- **Rien d'autre que le protocole sur stdout.** En transport stdio, stdout est
  le canal du protocole : les messages de mise au point vont sur stderr
  (`console.error`).
- **Les erreurs sont rendues, pas levées** : `isError: true` et un texte
  lisible. Claude comprend ce qui s'est passé et peut réessayer autrement.

## Lancer le serveur

```bash
cd serveur
npm install
HELPDESK_URL=http://localhost:3000 HELPDESK_TOKEN=jeton-de-formation node index.mjs
```

Pour Claude Code :

```bash
claude mcp add helpdesk --env HELPDESK_URL=http://localhost:3000 \
  --env HELPDESK_TOKEN=jeton-de-formation -- node chemin/vers/serveur/index.mjs
```

## Le livrer dans un plugin (slide 62)

`plugin-extrait.json` montre les deux blocs à ajouter au manifeste :

- `userConfig` : Claude Code demande l'URL et le jeton à l'activation du
  plugin. Le jeton, `sensitive`, va dans le magasin d'identifiants de Claude Code, pas dans
  `settings.json` ni dans le dépôt.
- `mcpServers` : la commande qui lance le serveur, avec
  `${CLAUDE_PLUGIN_ROOT}` pour le chemin et `${user_config.…}` pour les valeurs.

Dans un plugin, le serveur doit marcher sans `npm install` : le TP 5 le livre
en un seul fichier, construit par `npm run build` (esbuild). Le plugin complet
est dans `module3-plugins/37-45-plugin-et-marketplace/`.

Le même serveur, avec son README, est dans `tp5-mcp/serveur/`.
