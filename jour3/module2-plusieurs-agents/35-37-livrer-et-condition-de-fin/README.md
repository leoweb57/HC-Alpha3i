# Slides 35 et 37 · Le chef d'orchestre, et la condition de fin

Module 2 · Préparer le TP 2. Le skill `/livrer` qui enchaîne les agents
(slide 35), et la condition de fin qu'on lui donne avec `/goal` (slide 37).

## `/livrer` : un skill, pas un agent

Le skill est lu par votre session, qui délègue à chaque agent à son tour. Il
contient le plan, les retours en arrière, et leur nombre maximal :

| Étape | Qui | Retour si échec |
|---|---|---|
| 1. La spec | agent `regles` | Une contradiction : arrêt |
| 2. Le code | agent `dev` | |
| 3. Les tests | agent `testeur` | |
| 4. Le contrôle | `npm test`, puis le script de couverture (pas un agent) | Vers l'étape 3, deux fois au plus |
| 5. La revue | agent `relecteur` | Un constat important : vers l'étape 2, une fois |
| 6. Le résumé | la session | |

`disable-model-invocation: true` : on lance `/livrer 482` soi-même.

## `/goal` : la condition de fin

`condition-de-fin.md` contient la ligne complète à taper après `/livrer 482`.
Chaque partie est vérifiable par une commande ou par la lecture d'un fichier :

| Partie | Vérifiée par |
|---|---|
| couverture ≥ 80 % sur les fichiers modifiés | le code de sortie du script |
| tests verts | le code de sortie de `npm test` |
| pas de constat important | la lecture de `revue.md` |
| aucun test existant modifié | `git diff --name-status` : que des `A` (ajoutés) |
| arrêt après 25 tours | la borne, au cas où |

Une condition floue (« le code est propre ») ne s'arrête jamais, ou s'arrête
n'importe quand.

Le pipeline complet est dans `tp2-pipeline/exemple/`.

Source : [Keep Claude working toward a goal](https://code.claude.com/docs/en/goal).
