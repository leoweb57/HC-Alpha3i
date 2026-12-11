# Slide 72 · Trois précautions

Module 6 · Hooks. Les deux lignes de la slide dans un hook `Stop` complet.

| Précaution | Dans le script |
|---|---|
| Ne pas relancer en boucle | `if (entree.stop_hook_active) process.exit(0);` |
| Borner les relances | Un compteur par session dans `.claude/.relances/` : au bout de 3, Claude s'arrête et vous rend la main |
| Une sortie courte | Les 15 dernières lignes des tests, pas le rapport entier : chaque ligne coûte des tokens |

Claude Code a son propre garde-fou : après 8 relances d'affilée par des hooks
Stop, il s'arrête. Le compteur du script s'arrête bien avant.

Ajoutez `.claude/.relances/` à votre `.gitignore`.

## Les autres précautions, valables pour tout hook

- **Testez le script seul** avant de le brancher :
  `echo '{"cwd":".","session_id":"test"}' | node .claude/hooks/stop-avec-garde.mjs ; echo $?`
- **Un hook tourne avec vos droits**, sans demander. Relisez un hook avant de
  l'installer, surtout dans un dépôt qui n'est pas le vôtre.
- **`/hooks`** liste les hooks en vigueur et leur origine.

Source : [Hooks reference](https://code.claude.com/docs/en/hooks).
