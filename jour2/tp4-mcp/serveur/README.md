# Serveur MCP HelpDesk

Exemple de formation. Quatre outils au-dessus de l'API HelpDesk, transport stdio.

- `src/index.mjs` : le code, avec le SDK officiel (`@modelcontextprotocol/sdk`).
- `dist/index.mjs` : le même, empaqueté en un seul fichier par esbuild. C'est lui qu'on branche et qu'on met dans le plugin : rien à installer.

Variables : `HELPDESK_URL` (http://localhost:3000 par défaut), `HELPDESK_TOKEN`.

```bash
npm install      # seulement pour modifier le serveur
npm run build    # régénère dist/index.mjs
```
