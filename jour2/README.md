# Jour 2 · Outiller Claude Code

Deux sortes de dossiers :

- **`tpN-…/`** : les travaux pratiques, chacun avec son `README.md` ;
- **`moduleN-…/`** : les exemples complets des slides. Chaque dossier porte le
  numéro et le titre de la slide, et contient du vrai code, commenté, plus
  complet que la slide.

## Les exemples, slide par slide

| Slide | Dossier | Contenu |
|---|---|---|
| 9 · Un prompt réutilisable | `module1-prompts/09-prompt-reutilisable/` | Le prompt en fichier, et le script qui le remplit avec le diff |
| 13 · Baliser | `module1-prompts/13-baliser/` | Contexte, règles, données et exemples en balises |
| 19 · Des arguments | `module2-skills/19-arguments/` | `/corriger-ticket` avec `arguments` et `disable-model-invocation` |
| 26 · Dans un sous-agent | `module2-skills/26-executer-dans-un-sous-agent/` | `/audit-doc` avec `context: fork` |
| 21 à 23 · Fichiers annexes et script | `module2-skills/21-23-fichiers-annexes-et-script/` | `/verifier` complet, avec `couverture.mjs` |
| 28 · Documentation | `module2-skills/28-skill-de-documentation/` | `/documenter` et son gabarit |
| 29 · Refactorisation | `module2-skills/29-skill-de-refactorisation/` | `/refactorer` et son script |
| 37 à 46 · Plugin et marketplace | `module3-plugins/37-46-plugin-et-marketplace/` | Un catalogue complet, validé par `claude plugin validate` |
| 56, 57 · Ajouter un serveur MCP | `module4-mcp/56-57-ajouter-un-serveur/` | Les commandes, et le `.mcp.json` équivalent |
| 61 · Permissions MCP | `module4-mcp/61-permissions-mcp/` | `allow`, `ask`, `deny` sur des outils MCP |
| 63, 64 · Écrire et livrer un serveur | `module4-mcp/63-64-ecrire-et-livrer-un-serveur/` | Le serveur HelpDesk en Node, et l'extrait de `plugin.json` |

## Comment s'en servir

Chaque dossier d'exemple a la forme d'un projet : copiez son `.claude/` dans
`helpdesk-jours2-3/`, puis suivez « À essayer » dans son `README.md`.

Plusieurs exemples reprennent le corrigé d'un TP : le README le signale. Ces
exemples sont écrits d'après la documentation de Claude Code, consultée en
décembre 2026. Rejoués le 12 décembre dans de vraies sessions (Claude Code
2.1.346) : `/corriger-ticket` (les arguments nommés), `/audit-doc` (dans un
sous-agent Explore), `/verifier`, `/documenter`, `/refactorer` ; le plugin et
son marketplace (validation, installation, mise à jour). Non rejoué : le
serveur MCP livré par le plugin, dans une session.
