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

Les outils intégrés, d'après la référence (relevé du 13 décembre 2026 ; la liste évolue avec les versions) :

| Outil | Ce qu'il fait | Permission demandée |
|---|---|---|
| `Agent` | Lance un sous-agent avec son propre contexte | Non |
| `Artifact` | Publie un fichier HTML ou Markdown sur claude.ai | Oui |
| `AskUserQuestion` | Pose des questions à choix multiples | Non |
| `Bash` | Exécute des commandes shell | Oui |
| `CronCreate` | Programme un prompt, récurrent ou unique, dans la session | Non |
| `CronDelete` | Annule une tâche programmée de la session | Non |
| `CronList` | Liste les tâches programmées de la session | Non |
| `Edit` | Modifie un fichier par endroits | Oui |
| `EndConversation` | Met fin à la session, dans de rares cas | Non |
| `EnterPlanMode` | Passe en mode plan | Non |
| `EnterWorktree` | Crée ou ouvre un worktree git | Pour certains worktrees |
| `ExitPlanMode` | Présente un plan à valider et sort du mode plan | Oui |
| `ExitWorktree` | Sort d'un worktree | Dans certains cas |
| `Glob` | Trouve des fichiers par motif | Non |
| `Grep` | Cherche dans le contenu des fichiers | Non |
| `ListAgents` | Liste les agents joignables par SendMessage | Non |
| `ListMcpResourcesTool` | Liste les ressources des serveurs MCP | Non |
| `ListPlugins` | Liste les plugins activés sur votre compte claude.ai | Non |
| `ListSkills` | Liste les skills activés sur votre compte claude.ai | Non |
| `LSP` | Intelligence de code par un serveur de langage | Non |
| `Monitor` | Lance une commande en arrière-plan et renvoie sa sortie | Oui |
| `NotebookEdit` | Modifie les cellules d'un notebook Jupyter | Oui |
| `PowerShell` | Exécute des commandes PowerShell | Oui |
| `propose_skills` | Affiche une carte de skills proposés | Non |
| `PushNotification` | Envoie une notification sur l'ordinateur ou le téléphone | Non |
| `Read` | Lit un fichier | Non |
| `ReadMcpResourceTool` | Lit une ressource MCP par son URI | Non |
| `RemoteTrigger` | Gère les tâches programmées dans le cloud | Pour certaines actions |
| `REPL` | Exécute du JavaScript en Code Mode | Non |
| `ReportFindings` | Rend les remarques d'une relecture sous forme de liste | Non |
| `ScheduleWakeup` | Reprogramme l'itération suivante d'un /loop | Non |
| `SearchPlugins` | Cherche dans le catalogue de plugins claude.ai | Non |
| `SearchSkills` | Cherche des skills claude.ai | Non |
| `SendFeedback` | Prépare un retour à relire avant envoi | Non |
| `SendMessage` | Envoie un message à un autre agent ou une autre session | Non |
| `SendUserFile` | Vous envoie des fichiers de la session | Non |
| `ShareOnboardingGuide` | Publie ONBOARDING.md et renvoie un lien | Non |
| `Skill` | Exécute un skill dans la conversation | Pour certains skills |
| `SubagentHandback` | Rend le rapport final d'un sous-agent | Non |
| `SuggestPluginInstall` | Affiche une carte de plugins suggérés | Non |
| `SuggestSkills` | Affiche une carte de skills à ajouter | Non |
| `TaskCreate` | Crée une tâche dans la liste de tâches | Non |
| `TaskGet` | Donne le détail d'une tâche | Non |
| `TaskList` | Liste les tâches et leur état | Non |
| `TaskStop` | Arrête une tâche d'arrière-plan | Non |
| `TaskUpdate` | Met à jour une tâche | Non |
| `TodoWrite` | Gère la liste de contrôle de la session | Non |
| `ToolSearch` | Cherche et charge des outils différés | Non |
| `WaitForMcpServers` | Attend les serveurs MCP encore en connexion | Non |
| `WebFetch` | Récupère le contenu d'une URL | Oui |
| `WebSearch` | Fait une recherche web | Oui |
| `Workflow` | Lance un workflow dynamique de sous-agents | Oui |
| `Write` | Crée ou écrase un fichier | Oui |

Les outils MCP s'ajoutent à cette liste, sous la forme `mcp__<serveur>__<outil>` : `/mcp` affiche leurs noms exacts.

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
