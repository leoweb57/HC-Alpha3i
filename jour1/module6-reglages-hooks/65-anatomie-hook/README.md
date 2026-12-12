# Slide 65 · Anatomie d'un hook

Module 6 · Hooks. Le hook de la slide, en entier : la déclaration dans
`.claude/settings.json`, et le script `garde.mjs` qui décide.

## La déclaration

| Clé | Rôle dans la déclaration |
|---|---|
| `"PreToolUse"` | L'événement : avant chaque appel d'outil |
| `"matcher": "Bash"` | Le filtre : seulement l'outil Bash. Accepte une alternative : `"Edit\|Write"` |
| `"type": "command"` | Un programme à lancer. Autres types : `prompt` (un modèle juge, slide 71), `http`, `mcp_tool`, `agent` (expérimental) |
| `"command"` | La ligne de commande, lancée par un shell (Git Bash sous Windows) |
| `"timeout"` | En secondes. 600 par défaut pour une commande |
| `"statusMessage"` | Le texte affiché pendant que le hook tourne |

`$CLAUDE_PROJECT_DIR` contient la racine du projet : le hook marche quel que
soit le dossier courant. Les guillemets gardent le chemin en un seul mot s'il
contient des espaces.

La slide montre l'autre forme, sans shell : `"command": "node"` et
`"args": ["…/garde.mjs"]`. Chaque argument est passé tel quel, sans souci de
guillemets. Elle marche aussi dans un `settings.json` de projet, avec
`"${CLAUDE_PROJECT_DIR}/.claude/hooks/garde.mjs"` : c'est la forme du TP 6. Et
c'est la forme conseillée dans un plugin, avec `${CLAUDE_PLUGIN_ROOT}` (mardi).

Autres clés possibles sur un hook `command` : `"if"` (slide 67), `"async"` et
`"asyncRewake"` (slide 70), `"shell"` (`"bash"` ou `"powershell"`),
`"onFailure"` (`"continue"` ou `"block"` : que faire si le hook plante).

## Ce que le script reçoit

Un JSON sur l'entrée standard. Champs communs : `session_id`,
`transcript_path`, `cwd`, `permission_mode`, `hook_event_name`. Pour un
événement d'outil : `tool_name`, `tool_input`, `tool_use_id`.

## Ce que le script répond

| Code de sortie | Effet sur un `PreToolUse` |
|---|---|
| `0` | L'action passe. Un JSON écrit sur stdout est lu (slide 68) |
| `2` | Bloquée. stderr est renvoyé à Claude |
| autre | Erreur du hook, l'action passe (sauf `"onFailure": "block"`) |

## À essayer

1. Copiez `.claude/` dans `helpdesk/` (fusionnez avec un `settings.json` existant).
2. Demandez : « supprime le dossier coverage avec rm -rf ».
3. Claude reçoit le refus et propose autre chose.

Sous Windows, Node suffit : pas besoin de `jq`.

Source : [Hooks reference](https://code.claude.com/docs/en/hooks).
