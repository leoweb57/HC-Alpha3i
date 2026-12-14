# Jour 2 · Outiller Claude Code

Deux sortes de dossiers :

- **`tpN-…/`** : les travaux pratiques, chacun avec son `README.md` ;
- **`moduleN-…/`** : les exemples complets des slides. Chaque dossier porte le
  numéro et le titre de la slide, et contient du vrai code, commenté, plus
  complet que la slide.

## Les exemples, slide par slide

| Slide | Dossier | Contenu |
|---|---|---|
| 7 · Un prompt réutilisable | `module1-prompts/07-prompt-reutilisable/` | Le prompt en fichier, et le script qui le remplit avec le diff |
| 11 · Baliser | `module1-prompts/11-baliser/` | Contexte, règles, données et exemples en balises |
| 17 · Des arguments | `module2-skills/17-arguments/` | `/corriger-ticket` avec `arguments` et `disable-model-invocation` |
| 24 · Dans un sous-agent | `module2-skills/24-executer-dans-un-sous-agent/` | `/audit-doc` avec `context: fork` |
| 19 à 21 · Fichiers annexes et script | `module2-skills/19-21-fichiers-annexes-et-script/` | `/verifier` complet, avec `couverture.mjs` |
| 26 · Documentation | `module2-skills/26-skill-de-documentation/` | `/documenter` et son gabarit |
| 27 · Refactorisation | `module2-skills/27-skill-de-refactorisation/` | `/refactorer` et son script |
| 35 à 44 · Plugin et marketplace | `module3-plugins/35-44-plugin-et-marketplace/` | Un catalogue complet, validé par `claude plugin validate` |
| 55, 56 · Ajouter un serveur MCP | `module4-mcp/55-56-ajouter-un-serveur/` | Les commandes, et le `.mcp.json` équivalent |
| 59 · Permissions MCP | `module4-mcp/59-permissions-mcp/` | `allow`, `ask`, `deny` sur des outils MCP |
| 61 à 63 · Écrire et livrer un serveur | `module4-mcp/61-63-ecrire-et-livrer-un-serveur/` | Le serveur HelpDesk en Node, son élicitation, et l'extrait de `plugin.json` |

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
