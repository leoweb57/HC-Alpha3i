# Jour 3 · TP 1 · Trois réglages, un même prompt (15 min)

Le même prompt, sur le même code, avec trois réglages. Vous comparez le coût, le temps et la qualité de la réponse. La question : l'advisor et l'effort changent-ils quelque chose, et à quel prix ?

Tout se passe dans `helpdesk-jours2-3/`. Les prompts ne modifient aucun fichier.

## Les trois réglages

| Réglage | Dans Claude |
|---|---|
| 1. Sonnet | `/model sonnet` · `/effort medium` · `/advisor off` |
| 2. Sonnet + advisor Opus | `/model sonnet` · `/effort medium` · `/advisor opus` |
| 3. Opus, effort élevé | `/model opus` · `/effort high` · `/advisor off` |

**Avant chaque essai : `/clear`.** Sinon `/usage` additionne les essais, et le second profite de ce que le premier a déjà lu.

## Les deux prompts

**Prompt 1, une question.**

```text
Lis src/services/penalite.ts. En cinq lignes au plus : que calcule calculerPenalites, et quel comportement ressemble à un oubli ?
```

**Prompt 2, une proposition de code.**

```text
Sans modifier de fichier : propose une table qui remplace les trois blocs de calculerPenalites (src/services/penalite.ts), avec la fonction qui l'utilise, en moins de 30 lignes. Les montants doivent rester identiques au centime près.
```

Commencez par le prompt 1 sur les trois réglages, puis le prompt 2 si vous avez le temps.

## Ce que vous regardez, et où

| Quoi | Où |
|---|---|
| Le coût | `/usage`, ligne `Estimated cost` |
| Le temps | `/usage`, ligne `Total duration` |
| Le nombre d'appels au modèle | `/usage`, ligne `Prompt cache (main)` : `requests` |
| L'advisor a-t-il servi ? | `/usage`, partie `Usage by model` : Opus apparaît-il ? |
| La qualité | Vous lisez la réponse (voir plus bas) |

Notez-le où vous voulez :

| Réglage | Prompt | Coût | Temps | Appels | Qualité |
|---|---|---|---|---|---|
| 1. Sonnet | 1 | | | | |
| 2. Sonnet + advisor | 1 | | | | |
| 3. Opus, effort élevé | 1 | | | | |

## Juger la qualité

**Prompt 1.** La bonne réponse trouve que la majoration de 10 % pour un ticket sans agent manque en priorité normale. Une très bonne réponse trouve aussi un ou deux autres points : le plafond de 5 000 appliqué au total mais pas au détail, ou la majoration appliquée après le plafond du ticket.

**Prompt 2.** Regardez trois choses :

- La priorité normale garde-t-elle « pas de majoration sans agent » ?
- La priorité `basse` donne-t-elle toujours 0 ?
- Une date invalide donne-t-elle toujours 0 ? Le code d'origine teste `h > 0`. Une proposition qui écrit `if (h <= 0) continue` laisse passer `NaN`, et le montant devient `NaN`.

## Pour aller plus loin

S'il vous reste du temps, changez une seule chose à la fois et relancez :

- l'effort : Sonnet en `low`, Opus en `medium` ;
- Haiku : `/model haiku` ;
- l'advisor sur Opus : `/model opus` puis `/advisor opus`.

## Bilan

Nos mesures, le 15 décembre 2026, en mode headless, un essai par réglage :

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
