# Serveur MCP HelpDesk

Exemple de formation. Quatre outils au-dessus de l'API HelpDesk : `lister_tickets`, `lire_ticket`, `creer_ticket` (avec une élicitation), `supprimer_ticket`.

- `src/index.mjs` : le code, commenté, avec le SDK officiel (`@modelcontextprotocol/sdk`).
- `dist/index.mjs` : le même, empaqueté en un seul fichier par esbuild. C'est lui qu'on branche et qu'on met dans le plugin : rien à installer.

## Deux transports

| Mode | Lancement | Variables |
|---|---|---|
| stdio (par défaut) | Claude Code lance `node dist/index.mjs` | `HELPDESK_URL` (http://localhost:3000 par défaut), `HELPDESK_TOKEN` : le jeton de l'API |
| HTTP | Vous lancez le serveur ; Claude Code l'appelle sur `http://localhost:<MCP_PORT>/mcp` | Les mêmes, plus `MCP_PORT` et `MCP_JETON` : le jeton que chaque client doit envoyer dans `Authorization: Bearer …` |

En HTTP, une requête sans le bon jeton reçoit `401`.

```bash
npm install      # seulement pour modifier le serveur
npm run build    # régénère dist/index.mjs
```
