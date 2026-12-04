# AutoTest

Génère des cas de test Squash TM à partir d'un cahier des charges. n8n enchaîne trois agents Claude (analyse, descriptif, final), lancés par l'Agent SDK dans `agent-service/`. L'interface est une appli Electron (`desktop/`).

## Vérifier avant de dire que c'est fini

- `npm run typecheck`, dans `agent-service/`
- `node --check desktop/renderer/app.js`

Il n'y a ni tests, ni CI : ces deux commandes sont le seul filet. Dis-le quand une modification ne peut pas être vérifiée par elles.

## Quatre pièges

- Les `.bat` sont en CRLF. Un `.bat` enregistré en LF ne s'exécute pas correctement.
- `a3i.css` existe en trois exemplaires : `agent-service/public/`, `desktop/renderer/`, `form/`. Une modification se fait dans les trois.
- `.claude/agent-memory/<phase>/` est la mémoire des agents : elle change toute seule. Ne la modifie pas, et ne la mets pas dans un commit de code.
- Les fichiers `tools/standard-*.md` sont écrasés à chaque mise à jour de l'appli. Une modification durable se fait à la source.

## Ce que tu ne fais pas

- Lire ou afficher `tools/redmine.config.json`.
- Modifier les contrats entre n8n et `agent-service` sans le signaler : voir `INDUSTRIALISATION.md`.
- Changer la version de Claude Code épinglée dans `tools/components.bat`.
