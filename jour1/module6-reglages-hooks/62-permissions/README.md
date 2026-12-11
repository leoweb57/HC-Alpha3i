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

Source : [Configure permissions](https://code.claude.com/docs/en/permissions).
