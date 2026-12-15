# Jour 3 · TP 1 · Trois réglages, un même prompt (15 min)

Le même prompt, sur le même code, avec trois réglages. Vous comparez le coût, le temps et la qualité de la réponse. La question : l'advisor et l'effort changent-ils quelque chose, et à quel prix ?

Tout se passe dans `helpdesk-jours2-3/`, dans Git Bash. Les prompts ne modifient aucun fichier.

## Les deux prompts

Mettez le prompt dans une variable : vous le réutilisez tel quel pour les trois réglages.

**Prompt 1, une question.**

```bash
P="Lis src/services/penalite.ts. En cinq lignes au plus : que calcule calculerPenalites, et quel comportement ressemble à un oubli ?"
```

**Prompt 2, une proposition de code.**

```bash
P="Sans modifier de fichier : propose une table qui remplace les trois blocs de calculerPenalites (src/services/penalite.ts), avec la fonction qui l'utilise, en moins de 30 lignes. Les montants doivent rester identiques au centime près."
```

Commencez par le prompt 1 sur les trois réglages, puis le prompt 2 si vous avez le temps.

## Les trois réglages

Chaque commande lance une session neuve, sans historique : les essais ne se mélangent pas. `mesurer.mjs` affiche la réponse, puis les mesures.

**1. Sonnet**

```bash
claude -p "$P" --model sonnet --effort medium --allowedTools "Read Grep Glob" --output-format json | node ../jour3/tp1-modeles/mesurer.mjs
```

**2. Sonnet + advisor Opus**

```bash
claude -p "$P" --model sonnet --effort medium --settings '{"advisorModel":"opus"}' --allowedTools "Read Grep Glob" --output-format json | node ../jour3/tp1-modeles/mesurer.mjs
```

**3. Opus, effort élevé**

```bash
claude -p "$P" --model opus --effort high --allowedTools "Read Grep Glob" --output-format json | node ../jour3/tp1-modeles/mesurer.mjs
```

| Option | Ce qu'elle fait |
|---|---|
| `-p` | Une seule demande, sans conversation : Claude répond, puis s'arrête |
| `--model`, `--effort` | Le modèle et l'effort, pour cette commande seulement |
| `--settings '{"advisorModel":"opus"}'` | L'advisor Opus, pour cette commande seulement |
| `--allowedTools "Read Grep Glob"` | Claude peut lire le code, rien d'autre |
| `--output-format json` | Une réponse en JSON, avec les mesures |

## Ce que vous mesurez

`mesurer.mjs` affiche, sous la réponse :

| Ligne | Ce qu'elle dit |
|---|---|
| `Coût estimé` | Le coût au tarif catalogue. Avec un abonnement, ce n'est pas ce que vous payez, mais ça se compare |
| `Temps` | La durée de la commande |
| `Appels` | Le nombre d'appels au modèle : un par étape (lire un fichier, répondre) |
| `Modèles` | Les modèles qui ont travaillé. Opus apparaît dans le réglage 2 ? L'advisor a servi |

Notez-le où vous voulez :

| Réglage | Prompt | Coût | Temps | Appels | Opus consulté ? | Qualité |
|---|---|---|---|---|---|---|
| 1. Sonnet | 1 | | | | — | |
| 2. Sonnet + advisor | 1 | | | | | |
| 3. Opus, effort élevé | 1 | | | | — | |

**L'autre façon, dans Claude Code.** Lancez `claude`, réglez avec `/model`, `/effort` et `/advisor`, faites `/clear`, collez le prompt, puis tapez `/usage`. Vous aurez moins d'informations : avec un abonnement, `/usage` montre surtout les barres de votre forfait. Le nombre d'appels et le détail par modèle n'y sont que pour un compte API. Sans eux, vous ne voyez pas si l'advisor a servi. D'où `claude -p`.

## Juger la qualité

**Prompt 1.** La bonne réponse trouve que la majoration de 10 % pour un ticket sans agent manque en priorité normale. Une très bonne réponse trouve aussi un ou deux autres points : le plafond de 5 000 appliqué au total mais pas au détail, ou la majoration appliquée après le plafond du ticket.

**Prompt 2.** Regardez trois choses :

- La priorité normale garde-t-elle « pas de majoration sans agent » ?
- La priorité `basse` donne-t-elle toujours 0 ?
- Une date invalide donne-t-elle toujours 0 ? Le code d'origine teste `h > 0`. Une proposition qui écrit `if (h <= 0) continue` laisse passer `NaN`, et le montant devient `NaN`.

## Pour aller plus loin

S'il vous reste du temps, changez une seule option et relancez :

- l'effort : `--effort low` sur Sonnet, `--effort medium` sur Opus ;
- Haiku : `--model haiku` ;
- l'advisor sur Opus : `--model opus --settings '{"advisorModel":"opus"}'`.

## Bilan

Nos mesures, le 15 décembre 2026, avec ces commandes, un essai par réglage :

| Réglage | Prompt 1 : temps, coût | Prompt 2 : temps, coût | Opus consulté ? |
|---|---|---|---|
| 1. Sonnet | 5 s, 0,04 $ | 14 s, 0,06 $ | — |
| 2. Sonnet + advisor | 5 s, 0,05 $ | 10 s, 0,05 $ | non |
| 3. Opus, effort élevé | 7 s, 0,09 $ | 53 s, 0,30 $ | — |

Ce qu'on en tire :

- **Prompt 1** : les trois trouvent l'oubli. Sur une question courte, le réglage cher n'apporte rien.
- **Prompt 2** : Opus prend quatre à cinq fois plus de temps et coûte cinq fois plus. Il est le seul à expliquer le cas de la date invalide. Le réglage 1 garde le bon test sans le dire. Le réglage 2 écrit `h <= 0` : la date invalide n'est plus protégée.
- **L'advisor** : Sonnet ne l'a pas consulté. Il ne l'appelle que quand il juge la tâche difficile ; tant qu'il ne sert pas, il ne change presque rien au coût.

Un essai par réglage ne prouve rien : vos chiffres seront différents. Ce qui compte, c'est l'ordre de grandeur, et ce que vous voyez dans la réponse.
