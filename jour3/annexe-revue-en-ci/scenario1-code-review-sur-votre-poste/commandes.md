# /code-review : les commandes

À taper dans une session Claude Code, depuis la branche à relire.

```text
/code-review                       votre branche + ce qui n'est pas commité
/code-review main...ma-branche     une branche contre une autre
/code-review src/tickets           un dossier
/code-review 123                   une pull request, par son numéro (GitHub, avec gh)
/code-review --fix                 applique les corrections proposées
/code-review --comment !123        publie la revue sur la merge request (GitLab, avec glab)
/code-review low                   moins de constats, moins de faux positifs
/code-review max                   la revue la plus poussée, la plus chère
```

`/review` est un autre nom de la même commande.

## Ce qu'elle lit

- `REVIEW.md` à la racine du dépôt, pris sur la branche par défaut d'`origin` :
  ce qui est important, ce qu'il ne faut pas signaler, ce qu'il faut toujours
  vérifier. Un `REVIEW.md` dans un sous-dossier s'applique à ce dossier.
- `CLAUDE.md`, comme toute session.

## Comment elle tourne

En arrière-plan, dans un sous-agent : votre session reste disponible. Le
résultat revient dans la conversation quand la revue est finie.

## Son coût

Sur votre forfait, comme le reste de la session. Le niveau (`low` … `max`)
change le nombre d'agents et de vérifications, donc le coût.

## `--comment` sur GitLab

Il faut `glab` installé et connecté (`glab auth login`) sur votre poste.

## Votre propre relecteur, à la place

`/code-review` suit ses propres étapes. Pour une revue qui suit les vôtres :
un agent `relecteur` (lundi, module 5) ou la commande `claude -p` du module 4
(`module4-headless/52-claude-p-entrees-et-sorties/relire.sh`), avec votre `REVIEW.md`.
