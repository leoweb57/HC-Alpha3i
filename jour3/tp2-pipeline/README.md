# Jour 3 · TP 2 · Un pipeline piloté par une condition de fin (45 min)

## Ce que vous allez faire

Compléter un pipeline de quatre agents et un skill qui les enchaîne, puis lui confier un ticket du début à la fin, sans intervenir.

Deux parcours. Choisissez-en un : les étapes ne sont pas les mêmes.

| | Parcours A · Sur HelpDesk | Parcours B · Sur votre projet |
|---|---|---|
| Vous partez de | Le ticket 482, quatre agents à compléter | Le portage du modèle horaire (Atelog), ou le ticket #5589 (Alpha 3i) |
| Le contrôle | La couverture des fichiers modifiés ≥ 80 % | La comparaison ancien / nouveau, ou vos tests Angular |
| Vous repartez avec | Un pipeline qui livre un ticket sans vous | Le même pipeline, adapté à votre cas |

## Avant de commencer : comment marche le pipeline

À lire avant l'étape 1 : tout ce qui suit sert dans les deux parcours.

### Un pipeline, c'est quoi ?

Des sous-agents qui travaillent **à la suite**. Chacun fait une seule tâche, puis passe un fichier au suivant. Celui du TP mène un ticket jusqu'au code relu.

| Agent · `.claude/agents/` | Ce qu'il fait | Outils | Modèle | Il passe au suivant |
|---|---|---|---|---|
| 1 · `regles` | Lit le ticket et les règles, écrit la spec | Lecture | Opus | `SPEC.md` |
| 2 · `dev` | Implémente la spec, rien d'autre | Édition | Sonnet | le diff |
| 3 · `testeur` | Écrit et lance les tests | Édition dans `tests/` | Sonnet | `rapport-tests.md` |
| 4 · le script `couverture.mjs` (pas un agent) | Compare la couverture au seuil | Un script | Aucun | un code de sortie |
| 5 · `relecteur` | Relit le diff, qu'il n'a pas écrit | Lecture | Opus | `revue.md` |

- **La couverture est un script, pas un agent.** Comparer un chiffre à un seuil ne demande pas de modèle.
- **Le modèle suit le module 1.** Opus là où l'on décide (la spec, la revue), Sonnet là où l'on exécute.
- **Deux agents en plus, selon le ticket.** Une maquette si le ticket touche le front, validée avant le code. Une mise à jour de la doc si le diff change un comportement documenté.

### Les agents se passent des fichiers, pas des résumés

Chaque agent écrit dans `docs/pipeline/<ticket>/` : `SPEC.md`, `rapport-tests.md`, `couverture.txt`, `revue.md`. Le code, lui, est dans le diff git.

- **On peut le relire** : vous, l'agent suivant, un job de CI.
- **Il survit à `/compact`** : un résumé s'oublie, un fichier reste.
- **On peut reprendre** : une étape échoue, on la relance seule, avec la même spec.
- **Il sert de preuve** : affiché dans la conversation, il permet à `/goal` de juger.

Un résumé passé d'agent en agent se déforme à chaque passage. Un fichier se relit.

### Un agent, de près : `testeur`

Un agent du pipeline est un fichier `.claude/agents/<nom>.md` : un en-tête, puis sa consigne.

| Champ | Ce qu'on y met |
|---|---|
| `tools` | Seulement les outils utiles à cet agent. Le relecteur n'a ni `Edit` ni `Write` |
| `model` | `sonnet` pour exécuter, `opus` pour décider |
| `maxTurns` | Une borne par agent : un agent qui tourne en rond s'arrête |
| `skills` | Les skills chargés dès le départ, par exemple les conventions de test de l'équipe |
| Le corps | Ce qu'il lit, ce qu'il ne touche pas, ce qu'il rend |

« Ne modifie jamais `src/` » est une consigne : elle est suivie le plus souvent, sans garantie. Pour en être sûr, un script vérifie après l'agent avec `git diff --name-only`.

Le testeur signale un test qui échoue à cause du code, il ne corrige pas le code. Sinon, il finit par réécrire le code pour faire passer ses tests.

### Le chef d'orchestre : le skill `/livrer`

Un skill, lancé dans votre conversation, enchaîne les agents. Il connaît tout le déroulé ; chaque agent ne connaît que son étape.

```text
1. Délègue à regles : la spec du ticket.
2. Délègue à dev : implémenter la spec.
3. Délègue à testeur : les tests et leur rapport.
4. Lance le script de couverture. Échec : retour à l'étape 3, deux fois au plus.
5. Délègue à relecteur : la revue du diff. Constat important : retour à l'étape 2, une fois.
6. Affiche : fichiers modifiés, couverture, constats.
```

- **`disable-model-invocation: true`** : c'est vous qui lancez une livraison, pas Claude de sa propre initiative.
- **« Délègue à … »** : chaque agent démarre dans une conversation vierge. Votre conversation ne reçoit que son retour court.
- **Les contrôles sont écrits** : un script, ou la revue, décide si on passe à l'étape suivante.
- **Les retours sont comptés** : deux fois, puis arrêt et compte rendu. Sans nombre, deux agents peuvent se renvoyer la balle longtemps.
- **L'étape 6 affiche le résumé** : c'est ce que vous lisez, et ce que `/goal` pourra juger.

Le skill est une consigne : Claude la suit le plus souvent. Pour un enchaînement garanti à l'identique, il faut un workflow.

### Un contrôle : trois façons de l'imposer

| Où | Comment | Ce que ça vaut |
|---|---|---|
| Dans l'étape du skill | Un script rend un code de sortie ; Claude le lit et applique la règle écrite | Suivi, sans garantie |
| Dans les réglages | Un hook `SubagentStop` ou `Stop` refuse la fin (code 2) tant que le seuil n'est pas atteint | Imposé |
| Pour la session | `/goal` : après chaque tour, un modèle juge ce que la conversation montre | Jugé |

On les combine : le script mesure, le skill réagit, `/goal` garde Claude au travail tant que le script ne passe pas.

Un hook `Stop` n'est pas coupé au bout de huit refus si Claude utilise des outils entre deux : prévoyez un compteur dans le script.

### Piloter par une condition de fin

Le skill fait **une** passe complète. Si tout passe du premier coup, c'est fini. Sinon, `/goal` relance un tour tant que la condition n'est pas remplie, avec la raison du verdict : couverture trop basse, constat important dans la revue…

- Le skill décrit le chemin, la condition dit où s'arrêter : il faut les deux.
- L'évaluateur ne lit que la conversation : c'est l'étape 6 du skill, qui affiche les résultats, qui rend la condition jugeable.
- Tant qu'un agent travaille en arrière-plan, l'évaluation attend : c'est normal.
- `Ctrl+O` montre le détail des verdicts, `/goal` montre l'état.

### Six bornes pour un pipeline

Un pipeline qui tourne seul doit pouvoir s'arrêter seul.

| Borne | Où |
|---|---|
| `maxTurns` | Dans l'en-tête de chaque agent |
| Des retours comptés | Deux reprises par contrôle, puis arrêt et compte rendu |
| « arrêt après 25 tours » | Dans la condition de `/goal`. En script : `--max-turns`, `--max-budget-usd` |
| Peu d'outils | Le relecteur lit, il n'édite pas. Aucun agent ne pousse |
| `claude -w ticket-482` | Tout le pipeline dans un worktree : votre copie de travail reste propre |
| Une personne | Elle lit la revue, pousse la branche et ouvre la merge request |

Un seul worktree pour tout le pipeline, pas un par agent : chaque agent doit voir le travail du précédent. `claude -w` part de la branche par défaut du dépôt distant ; pour emporter un travail non poussé, réglez `worktree.baseRef` à `head`. `--max-budget-usd` est une estimation : gardez une marge.

### Un relecteur qui n'a pas écrit le code

La même recette que Code Review, le service de revue d'Anthropic :

1. **Chercher** sous plusieurs angles : logique, sécurité, tests.
2. **Vérifier** chaque constat, avec une preuve `fichier:ligne`.
3. **Classer** : fusionner les doublons, trier en important ou détail.
4. **Publier** peu de constats, pas de remarques de style.

Quatre règles pour votre relecteur :

- **Un contexte neuf** : un sous-agent, pas une copie de la conversation, qui hériterait des angles morts de l'auteur.
- **En lecture seule** : il signale, la correction revient à l'agent `dev`.
- **Des consignes de revue écrites** : quoi signaler, à quel niveau, quoi ignorer.
- **Un modèle fort** : relire, c'est décider. Opus, ou un advisor.

Attention au champ `memory` : dès qu'il est activé, le sous-agent reçoit `Read`, `Write` et `Edit`. Un relecteur avec mémoire n'est plus en lecture seule.

## Parcours A · Sur HelpDesk

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Installer (5 min) | Vous copiez les agents et le skill dans HelpDesk | `/agents` montre les quatre agents |
| 2. Les agents (10 min) | Vous remplissez deux trous par agent | Chaque agent a ses outils, sa borne, son interdit |
| 3. Les contrôles (10 min) | Vous complétez trois passages de `/livrer` | Chaque échec a un retour, et un nombre de retours |
| 4. Lancer (20 min) | La condition de fin, puis `/livrer 482` | Le ticket est livré sans vous |

Le ticket : `helpdesk-jours2-3/tickets/482.md`, rouvrir un ticket clos. Sept critères d'acceptation, un point ouvert.

### Étape 1 · Installer (5 min)

Depuis la racine du dépôt, sur une branche, avec un dépôt propre :

```bash
cd helpdesk-jours2-3
git status --short          # vide ; sinon : git stash -u
git switch -c pipeline-482
cp -r ../jour3/tp2-pipeline/depart/.claude/. .claude/
```

La copie remplace l'agent `relecteur` de lundi par sa version du pipeline.

Lancez `claude`, puis `/agents`. **Vous devez voir** : `regles`, `dev`, `testeur`, `relecteur`.

| Pièce | Ce qu'elle fait | Ce qu'elle écrit |
|---|---|---|
| `regles` | Lit le ticket et le code, écrit la spec | `docs/pipeline/482/SPEC.md` |
| `dev` | Implémente la spec | `src/`, `docs/API.md` |
| `testeur` | Écrit les tests de la spec | `tests/`, `docs/pipeline/482/rapport-tests.md` |
| `relecteur` | Relit les fichiers modifiés | `docs/pipeline/482/revue.md` |
| `/livrer` | Enchaîne les quatre, lance les scripts, compte les retours | Rien : il délègue |
| `conventions-tests` | Les conventions de test, lues par le testeur | Rien : un skill de référence |

### Étape 2 · Les agents (10 min)

Ouvrez les quatre fichiers de `.claude/agents/`. Chaque trou est marqué `TROU 1` ou `TROU 2`.

| Agent | Trou 1 | Trou 2 |
|---|---|---|
| `regles` | `tools` : le minimum pour lire le code et écrire un fichier | `model` : écrire une spec, c'est décider |
| `dev` | `tools` : il écrit du code et lance le linter | Ce qu'il ne doit pas toucher, et pourquoi |
| `testeur` | `maxTurns` : une borne pour cet agent | Que faire quand un test échoue à cause du code |
| `relecteur` | `tools` : il signale, il ne corrige pas | La première ligne de `revue.md`, lisible par un script |

`tools` s'écrit comme une liste : `Read, Grep, Glob, Write`.

Pour le relecteur, la première ligne doit permettre de trancher sans tout relire. La condition de fin de l'étape 4 attend : `Constats importants : 0`.

### Étape 3 · Les contrôles (10 min)

Ouvrez `.claude/skills/livrer/SKILL.md`. Trois passages sont marqués `À COMPLÉTER`.

| Passage | La question | Une piste |
|---|---|---|
| Étape 4, le contrôle | Quel script, quel seuil ? Que faire en cas d'échec, combien de fois ? | `npm test`, puis `node scripts/couverture.mjs --seuil 80 --modifies` |
| Étape 5, la revue | Que faire d'un constat important, combien de fois ? | Retour au `dev`, une fois |
| Étape 6, le résumé | Qu'afficher pour que `/goal` puisse juger ? | Les sorties des scripts, le nombre de constats |

Un retour sans limite, c'est une boucle sans fin. Donnez toujours un nombre.

Relancez Claude (`/exit`, puis `claude`) : les agents et les skills sont lus au démarrage.

### Étape 4 · Lancer (20 min)

Dans Claude, `/clear`, puis la condition de fin :

```text
/goal node scripts/couverture.mjs --seuil 80 --modifies sort en 0 ; npm test sort en 0 ; la première ligne de docs/pipeline/482/revue.md est « Constats importants : 0 » ; aucun test existant n'est modifié ; arrêt après 25 tours.
```

Puis :

```text
/livrer 482
```

Laissez tourner. Ne répondez pas à sa place : s'il s'arrête, lisez pourquoi.

**Vous devez voir**, dans l'ordre :

1. `regles` écrit la spec. Le point ouvert du ticket (7 jours, ou 168 heures ?) y est tranché par défaut et marqué « À CONFIRMER ».
2. `dev` modifie `src/routes/`, `src/services/`, `docs/API.md`.
3. `testeur` écrit les tests et le rapport.
4. Les deux scripts du contrôle, et leurs sorties.
5. `relecteur` écrit la revue. Première ligne : `Constats importants : N`.
6. Le résumé, puis `/goal` qui annonce la condition atteinte.

Relisez ensuite `docs/pipeline/482/` : la spec, le rapport de tests, la revue. Cherchez le « À CONFIRMER » : c'est à vous de trancher.

### C'est réussi quand

- Le ticket 482 est livré sans que vous interveniez, en moins de 25 tours.
- La couverture des fichiers modifiés est au moins de 80 %, la revue n'a aucun constat important.
- Vous avez lu le point « À CONFIRMER » de la spec.

Gardez la branche : le TP 5 part de `docs/pipeline/482/`.

### Exemple

`exemple/.claude/` : les quatre agents et le skill, complets. Si le temps manque, copiez-les à la place des vôtres et passez à l'étape 4 :

```bash
cp -r ../jour3/tp2-pipeline/exemple/.claude/. .claude/
```

### Ce que chaque pièce apporte

| Pièce | Ce qu'elle garantit | Ce qu'elle ne garantit pas |
|---|---|---|
| Un agent par tâche | Un contexte neuf, des outils comptés | Qu'il respecte sa consigne (« pas `src/` ») |
| Des fichiers entre les agents | Une trace relisible, une étape relançable seule | Que le fichier dise vrai |
| Le script de couverture | Un chiffre exact, un code de sortie | Que les tests vérifient quelque chose |
| Les retours comptés | Pas de boucle sans fin | Que deux retours suffisent |
| `/goal` | Un tour de plus tant que la preuve manque | Rien que la conversation ne montre pas |

## Parcours B · Sur votre projet

Deux cas, au choix. Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

### Cas 1 · Atelog : le portage du modèle horaire

Les étapes 4 à 6 de votre chaîne de portage. Les règles (`regles.md`) et les tests de lundi sont là.

**Le principe : ancien contre nouveau.** Pour un portage, le contrôle n'est pas un seuil de couverture : c'est la comparaison des sorties de l'ancien et du nouveau code, sur les mêmes entrées.

```text
pour chaque cas enregistré (entrée, sortie de l'ancien) :
    sortie ← nouveau module NestJS(entrée)
    si sortie ≠ sortie de référence :
        afficher le cas, l'attendu, l'obtenu
        sortir en erreur
sortir en 0 : tous les cas sont identiques
```

- **Pas de Delphi dans le pipeline** : on rejoue les sorties déjà relevées, ici les 7 cas.
- **Le premier écart** donne à l'agent `dev` un cas précis à corriger.
- **Pour aller plus loin** : des entrées tirées au hasard, ou un échantillon de production, là où l'ancien code tourne encore.

Quand la spec ne correspond plus au code, l'ancien comportement est la seule référence.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Installer (5 min) | Les quatre agents et `/livrer`, comme au parcours A | `/agents` montre les quatre agents |
| 2. Changer le contrôle (10 min) | L'étape 4 de `/livrer` compare au lieu de mesurer la couverture | La commande de comparaison est écrite en entier |
| 3. Trancher (10 min) | Les trois points ouverts, avant de lancer | Chaque point a une décision écrite |
| 4. Lancer (20 min) | La condition de fin, puis `/livrer` | `comparer.mjs` répond CONFORME |

**Étape 2.** Dans `.claude/skills/livrer/SKILL.md`, remplacez l'étape 4 par :

```text
4. Lance les tests, puis joue les 7 cas et lance :
   node jeu-essai/comparer.mjs resultat-a-la-main/resultats-attendus.csv <correspondance.json> <dossier des cas obtenus>
   Affiche la sortie. Un cas « ÉCART » : retour à l'étape 2 avec le détail du cas, deux fois au plus.
```

**Étape 3.** Le pipeline ne tranchera pas ces points pour vous :

- Les deux comportements discutables du Delphi : reproduits à l'identique, ou écart décidé et écrit ?
- Où le pipeline capture-t-il la liste produite par le NestJS, pour qu'elle ait le format du corps envoyé à `GestionCreneauFiltre` ?
- La base de test : myScore y est-il installé ? Sinon, on compare aux sept cas déjà relevés, pas à un rejeu.

**Étape 4.**

```text
/goal comparer.mjs répond CONFORME pour les 7 cas ; les tests unitaires passent ; aucun fichier de resultat-a-la-main/ ni de source-delphi/ n'est modifié ; les comportements discutables sont listés dans le rapport ; arrêt après 30 tours.
```

**C'est réussi quand** `comparer.mjs` répond CONFORME, le code suit les règles de l'équipe, et le temps passé est noté à côté des six jours estimés à la main.

Le principe de la comparaison, sur un exemple jouet : `exemple/controle-portage/`.

### Cas 2 · Alpha 3i : le ticket #5589, page « liste des incidents »

Le cahier des charges (v0) donne la matière de chaque agent. Il laisse aussi huit points ouverts.

| Agent | Ce que donne le cahier des charges | À trancher avant de lancer |
|---|---|---|
| Règles | Trois niveaux : incident, analyse, action. Douze critères d'acceptation | Les huit points ouverts : filtres, pagination… |
| Maquette | Arborescence dépliable, zone de filtres, colonnes par niveau | Les colonnes, à faire valider. Joignez la maquette du 23/10 |
| Code | Une page Angular à créer ; la page de détail et l'endpoint existent | L'endpoint rend-il une liste ? Sinon, le périmètre change |
| Tests | CA1 à CA12, déjà écrits « étant donné, quand, alors » | Un test par critère décidé, pas par critère ouvert |
| Revue, doc | Le périmètre et le hors périmètre sont écrits | Rien hors du périmètre |

Ce qui change par rapport au pipeline HelpDesk :

- L'agent `regles` lit le cahier des charges et vos règles Angular (la charte CIMAG 19). Il marque chaque point ouvert « À CONFIRMER » et s'arrête s'il en reste : pour ce ticket, mieux vaut un arrêt qu'une décision par défaut.
- Un agent `maquette` en plus : une page HTML statique, qu'une personne valide avant l'agent `dev`.
- L'agent `testeur` écrit un test par critère d'acceptation décidé. Le contrôle de couverture utilise votre commande de test Angular.
- La condition de fin : votre commande de test sort en 0 ; la revue n'a aucun constat important ; aucun fichier hors du périmètre du ticket n'est modifié (`git diff --name-only`).

**C'est réussi quand** les huit points ouverts sont tranchés avant le lancement, et que le ticket est livré dans son périmètre.
