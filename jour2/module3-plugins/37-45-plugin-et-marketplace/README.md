# Slides 37 à 45 · Le plugin et son marketplace

Module 3 · Les plugins. Un dépôt de marketplace complet, prêt à être poussé sur
votre forge : le catalogue `marketplace.json`, et un plugin qui réunit tout ce
qu'on a construit lundi et mardi (skills, agent, hooks, serveur MCP).

Les deux manifestes passent `claude plugin validate` (Claude Code 2.1.345).

```text
.claude-plugin/marketplace.json          le catalogue (slide 44)
plugins/helpdesk-outils/
├─ .claude-plugin/plugin.json            le manifeste (slides 38, 43, 62)
├─ skills/verifier/ documenter/ refactorer/
├─ agents/relecteur.md
├─ hooks/hooks.json                      les hooks de lundi, chemins en ${CLAUDE_PLUGIN_ROOT}
├─ scripts/                              appelés par les hooks
└─ serveur/index.mjs                     le serveur MCP HelpDesk, en un seul fichier
```

## `plugin.json`

Seul `name` est obligatoire. Sans manifeste du tout, Claude Code charge ce
qu'il trouve dans les dossiers standard.

| Champ | Rôle |
|---|---|
| `name` | L'identifiant, en kebab-case. Préfixe tous les composants : `/helpdesk-outils:verifier` |
| `displayName` | Le nom affiché |
| `version` | Fige la version installée : changez-la pour livrer une mise à jour |
| `description`, `author`, `keywords` | Pour le catalogue |
| `userConfig` | Ce que Claude Code demande à l'activation (slide 43) |
| `mcpServers` | Les serveurs MCP du plugin (slide 62). On peut aussi les mettre dans un `.mcp.json` à la racine du plugin |

Autres champs utiles : `homepage`, `repository`, `license`, `dependencies`
(plugins requis), `defaultEnabled`, et des chemins (`skills`, `agents`,
`hooks`…) pour ranger les composants hors des dossiers standard.

### `userConfig`

| Champ d'une option | Rôle |
|---|---|
| `type` | `string`, `number`, `boolean`, `directory` ou `file` (obligatoire) |
| `title`, `description` | Le libellé et l'aide (obligatoires) |
| `required`, `default` | Valeur exigée, valeur par défaut |
| `sensitive` | `true` : saisie masquée, rangée dans le magasin d'identifiants de Claude Code (trousseau du système sous macOS, `~/.claude/.credentials.json` sous Linux), pas dans `settings.json` |
| `options` | Une liste fermée de valeurs |

Pour lire une valeur : `${user_config.api_url}` dans la configuration d'un
serveur MCP ou les `args` d'un hook ; `CLAUDE_PLUGIN_OPTION_API_URL` dans
l'environnement d'un hook.

### Les variables de chemin

| Variable | Contient |
|---|---|
| `${CLAUDE_PLUGIN_ROOT}` | Le dossier du plugin installé. Change à chaque mise à jour : n'y écrivez rien |
| `${CLAUDE_PLUGIN_DATA}` | Un dossier qui survit aux mises à jour : caches, dépendances installées |
| `${CLAUDE_PROJECT_DIR}` | La racine du projet |

## `marketplace.json`

| Champ | Rôle |
|---|---|
| `name` | Le nom du catalogue, après le `@` à l'installation |
| `owner.name` | Obligatoire |
| `plugins[].name` | Le nom à installer. Gardez le même que dans `plugin.json` |
| `plugins[].source` | Un chemin depuis la racine du catalogue (`./plugins/…`), ou un autre dépôt |
| `plugins[].description` | La ligne affichée dans `/plugin` |

## Les commandes

```bash
# Vérifier, avant de pousser
claude plugin validate .
claude plugin validate ./plugins/helpdesk-outils

# Essayer en local, sans forge
claude plugin marketplace add ./
claude plugin install helpdesk-outils@alpha3i-outils
claude plugin list

# Pour l'équipe, une fois le dépôt poussé (slides 44 et 45)
claude plugin marketplace add https://forge.exemple.fr/outils/plugins.git
claude plugin install helpdesk-outils@alpha3i-outils
```

Dans une session, les mêmes commandes existent sous `/plugin`.

## À essayer

1. `claude plugin validate .` depuis ce dossier.
2. Ajoutez le catalogue en local, installez le plugin : Claude Code demande
   l'URL de l'API et le jeton.
3. Dans `helpdesk-jours2-3/`, tapez `/helpdesk-outils:verifier`.

Sources : [Plugin manifest reference](https://code.claude.com/docs/en/plugins-reference),
[Create a marketplace](https://code.claude.com/docs/en/plugin-marketplaces).
