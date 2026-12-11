# Slide 67 · Filtrer sur la commande avec `if`

Module 6 · Aller plus loin avec les hooks. `matcher` filtre sur le nom de
l'outil (`Bash`). `if` filtre sur l'appel lui-même, avec la syntaxe des
permissions : le script ne tourne que pour un `git push`.

## La syntaxe de `if`

| `if` | Le hook tourne pour |
|---|---|
| `"Bash(git push *)"` | Toute commande `git push` |
| `"Bash(npm *)"` | Toute commande npm |
| `"Edit(*.ts)"` | Une modification d'un fichier `.ts` |
| `"Edit(src/**)"` | Une modification sous `src/` |

- Une seule règle par `if` : pas de `&&`, pas de `||`, pas de liste. Pour deux
  cas, déclarez deux hooks.
- Pour Bash, chaque sous-commande est examinée, y compris dans `$(…)` : `cd x && git push` déclenche le hook.
- `if` ne marche que sur les événements d'outils : `PreToolUse`, `PostToolUse`,
  `PostToolUseFailure`, `PermissionRequest`, `PermissionDenied`. Sur un autre
  événement, le hook ne tourne pas du tout.

## À essayer

Dans `helpdesk/`, sur `main`, demandez « pousse la branche » : refusé, avec la consigne.

Source : [Hooks reference](https://code.claude.com/docs/en/hooks).
