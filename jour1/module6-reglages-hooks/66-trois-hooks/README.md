# Slide 66 · Trois hooks qui servent tous les jours

Module 6 · Hooks. Les trois hooks de la slide, en deux versions :

| Fichier | Version |
|---|---|
| `.claude/settings.json` + `.claude/hooks/*.mjs` | En Node : marche partout, Windows compris, sans outil en plus |
| `settings-avec-jq.json` | Les commandes en une ligne de la slide. Il faut `jq` (absent de Git Bash par défaut) |

## Les trois hooks

| Événement | Script | Ce qu'il fait |
|---|---|---|
| `PostToolUse`, `Edit\|Write` | `formater.mjs` | Passe prettier sur le fichier modifié. Après coup : il ne bloque rien |
| `PreToolUse`, `Bash` | `interdire.mjs` | Refuse `rm -rf`, `git push --force`, `git reset --hard`. Code 2 : la raison va à Claude |
| `Stop` | `tests-avant-fin.mjs` | Lance les tests quand Claude veut s'arrêter. Rouges : il continue |

## Le piège du hook Stop

Un hook `Stop` qui bloque à chaque fois fait tourner Claude en boucle. Le champ
`stop_hook_active` de l'entrée vaut `true` quand Claude continue déjà à cause
d'un hook `Stop` : on laisse alors passer. Voir aussi la slide 72.

Un hook Stop peut aussi répondre en JSON, avec un code 0 :

```json
{ "decision": "block", "reason": "Les tests échouent : corrige avant de t'arrêter." }
```

## À essayer

1. Copiez `.claude/` dans `helpdesk/`.
2. Demandez une modification mal indentée : le fichier est reformaté.
3. Cassez un test, puis demandez une petite modification : Claude ne s'arrête
   pas tant que les tests sont rouges.

Source : [Hooks reference](https://code.claude.com/docs/en/hooks).
