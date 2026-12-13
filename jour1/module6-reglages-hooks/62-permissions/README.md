# Slide 62 · Permissions : autoriser, demander, interdire

Module 6 · Réglages. Un `.claude/settings.json` de projet, commité, avec les
trois listes. Le JSON n'accepte pas les commentaires : les explications sont ici.

## Les trois listes

| Liste | Effet |
|---|---|
| `allow` | L'action passe sans vous demander |
| `ask` | Claude vous demande à chaque fois, même si une autre règle l'autorise |
| `deny` | Refusée, toujours. `deny` l'emporte sur `ask`, qui l'emporte sur `allow` |

## Écrire une règle

| Règle | Ce qu'elle couvre |
|---|---|
| `Bash(npm run lint)` | Cette commande exacte |
| `Bash(npm run test *)` | `npm run test` suivi de n'importe quoi. L'espace avant `*` compte : sans elle, `npm run test*` couvrirait aussi `npm run testx` |
| `Bash(git push *)` | Tout `git push`, y compris `git push --force` |
| `PowerShell(git push *)` | La même chose quand Claude passe par PowerShell (Windows sans Git Bash) |
| `Read(./.env)` | Ce fichier, relatif au dossier du réglage |
| `Read(./secrets/**)` | Tout ce qui est sous `secrets/` |
| `Edit(src/**)` | Les modifications dans `src/` |
| `mcp__helpdesk__creer_ticket` | Un outil d'un serveur MCP (mardi) |

## Le format, outil par outil

Toutes les règles s'écrivent `Outil(précision)`. La précision dépend de l'outil :

| Format | Outils concernés | Ce que compare la précision |
|---|---|---|
| `Bash(npm run *)` | `Bash`, `Monitor` | Le texte de la commande |
| `PowerShell(Get-ChildItem *)` | `PowerShell` | Le texte de la commande |
| `Read(~/secrets/**)` | `Read`, `Grep`, `Glob`, `LSP` | Le chemin |
| `Edit(/src/**)` | `Edit`, `Write`, `NotebookEdit` | Le chemin |
| `Skill(deploy *)` | `Skill` | Le nom du skill |
| `Agent(Explore)` | `Agent` | Le type de sous-agent |
| `WebFetch(domain:example.com)` | `WebFetch` | Le domaine |
| `WebSearch` | `WebSearch` | Pas de précision : tout l'outil |

Pour viser tous les usages d'un outil, écrivez son nom seul : `Bash`, `Read`, `ExitPlanMode`.
Dans `deny`, les noms acceptent `*` : `"mcp__*"` interdit tous les outils MCP.

Deux détails de la doc :

- Une règle `Edit(...)` dans `allow` donne aussi la lecture du même chemin.
- Une règle `Read(...)` dans `deny` bloque aussi `Edit` et `Write` sur ce chemin.

## Les noms exacts des outils

Une règle utilise le nom de l'outil, pas le libellé affiché à l'écran : « Stop Task » s'écrit `TaskStop`.
La liste complète est dans la [référence des outils](https://code.claude.com/docs/en/tools-reference).

Ceux qui demandent une permission par défaut : `Bash`, `PowerShell`, `Monitor`, `Edit`, `Write`,
`NotebookEdit`, `WebFetch`, `WebSearch`, `ExitPlanMode`, `Workflow`, `Artifact`, certains
`Skill` et certains `EnterWorktree`. Les outils MCP prennent la forme `mcp__<serveur>__<outil>` :
`/mcp` affiche leurs noms exacts.

## Les autres champs de ce fichier

- `"$schema"` : l'autocomplétion dans votre éditeur. Claude Code l'ignore.
- `"defaultMode"` : le mode de départ des sessions. `default` demande à chaque
  action sensible ; `acceptEdits` laisse passer les modifications de fichiers ;
  `plan` ne modifie rien.

## Les trois fichiers de réglages

| Fichier | Portée | Commité ? |
|---|---|---|
| `~/.claude/settings.json` | Vous, tous vos projets | Non |
| `.claude/settings.json` | Le projet, toute l'équipe | Oui |
| `.claude/settings.local.json` | Vous, ce projet | Non (ignoré par git) |

Les réglages gérés de l'organisation passent devant tous les autres.

## À essayer

1. Copiez `.claude/settings.json` dans `helpdesk/`.
2. Demandez à Claude de lire `.env` : refusé.
3. Tapez `/permissions` pour voir les règles en vigueur et leur origine.

Sources : [Configure permissions](https://code.claude.com/docs/en/permissions), [Tools reference](https://code.claude.com/docs/en/tools-reference).
