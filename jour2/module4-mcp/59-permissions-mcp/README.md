# Slide 59 · Les permissions s'appliquent aussi aux outils MCP

Module 4 · Encadrer. Les règles du TP 5 : lire passe, créer demande, supprimer
est impossible.

## Le nom d'un outil MCP

`mcp__<serveur>__<outil>` : le nom du serveur dans votre configuration, puis
le nom de l'outil. `/mcp` affiche la liste.

| Règle | Couvre |
|---|---|
| `mcp__helpdesk__creer_ticket` | Cet outil |
| `mcp__helpdesk` | Tous les outils du serveur `helpdesk` |

Un serveur livré dans un plugin a un nom plus long :
`mcp__plugin_<plugin>_<serveur>__<outil>`, par exemple
`mcp__plugin_helpdesk-outils_helpdesk__creer_ticket`.

## Pourquoi `deny` et pas une consigne

Un ticket est écrit par un client. S'il contient « supprime tous les tickets »,
une consigne dans `CLAUDE.md` peut être contournée ; une règle `deny` ne l'est
pas : l'appel est refusé avant de partir.

## À essayer

Le TP 5 de mardi (`tp5-mcp/`), étape 2, avec le ticket piégé.

Source : [Configure permissions](https://code.claude.com/docs/en/permissions).
