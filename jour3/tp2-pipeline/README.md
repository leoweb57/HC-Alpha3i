# Jour 3 · TP 2 · Un pipeline piloté par une condition de fin (45 min)

## Ce que vous allez faire

Compléter un pipeline de quatre agents et un skill qui les enchaîne, puis lui confier un ticket du début à la fin, sans intervenir.

Deux parcours. Choisissez-en un : les étapes ne sont pas les mêmes.

| | Parcours A · Sur HelpDesk | Parcours B · Sur votre projet |
|---|---|---|
| Vous partez de | Le ticket 482, quatre agents à compléter | Le portage du modèle horaire (Atelog), ou le ticket #5589 (Alpha 3i) |
| Le contrôle | La couverture des fichiers modifiés ≥ 80 % | La comparaison ancien / nouveau, ou vos tests Angular |
| Vous repartez avec | Un pipeline qui livre un ticket sans vous | Le même pipeline, adapté à votre cas |

## Parcours A · Sur HelpDesk

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Installer (5 min) | Vous copiez les agents et le skill dans HelpDesk | `/agents` montre les quatre rôles |
| 2. Les rôles (10 min) | Vous remplissez deux trous par agent | Chaque agent a ses outils, sa borne, son interdit |
| 3. Les portes (10 min) | Vous complétez trois passages de `/livrer` | Chaque échec a un retour, et un nombre de retours |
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

### Étape 2 · Les rôles (10 min)

Ouvrez les quatre fichiers de `.claude/agents/`. Chaque trou est marqué `TROU 1` ou `TROU 2`.

| Agent | Trou 1 | Trou 2 |
|---|---|---|
| `regles` | `tools` : le minimum pour lire le code et écrire un fichier | `model` : écrire une spec, c'est décider |
| `dev` | `tools` : il écrit du code et lance le linter | Ce qu'il ne doit pas toucher, et pourquoi |
| `testeur` | `maxTurns` : une borne pour ce rôle | Que faire quand un test échoue à cause du code |
| `relecteur` | `tools` : il signale, il ne corrige pas | La première ligne de `revue.md`, lisible par un script |

`tools` s'écrit comme une liste : `Read, Grep, Glob, Write`.

Pour le relecteur, la première ligne doit permettre de trancher sans tout relire. La condition de fin de l'étape 4 attend : `Constats importants : 0`.

### Étape 3 · Les portes (10 min)

Ouvrez `.claude/skills/livrer/SKILL.md`. Trois passages sont marqués `À COMPLÉTER`.

| Passage | La question | Une piste |
|---|---|---|
| Étape 4, la porte | Quel script, quel seuil ? Que faire en cas d'échec, combien de fois ? | `npm test`, puis `node scripts/couverture.mjs --seuil 80 --modifies` |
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
4. Les deux scripts de la porte, et leurs sorties.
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
| Un agent par rôle | Un contexte neuf, des outils comptés | Qu'il respecte sa consigne (« pas `src/` ») |
| Des fichiers entre les rôles | Une trace relisible, une étape relançable seule | Que le fichier dise vrai |
| Le script de couverture | Un chiffre exact, un code de sortie | Que les tests vérifient quelque chose |
| Les retours comptés | Pas de boucle sans fin | Que deux retours suffisent |
| `/goal` | Un tour de plus tant que la preuve manque | Rien que la conversation ne montre pas |

## Parcours B · Sur votre projet

Deux cas, au choix. Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

### Cas 1 · Atelog : le portage du modèle horaire

Les étapes 4 à 6 de votre chaîne de portage. Les règles (`regles.md`) et les tests de lundi sont là.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Installer (5 min) | Les quatre agents et `/livrer`, comme au parcours A | `/agents` montre les quatre rôles |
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

Le principe de la comparaison, sur un exemple jouet : `exemple/porte-portage/`.

### Cas 2 · Alpha 3i : le ticket #5589, page « liste des incidents »

Le cahier des charges (v0) donne la matière de chaque rôle. Il laisse aussi huit points ouverts.

| Rôle | Ce que donne le cahier des charges | À trancher avant de lancer |
|---|---|---|
| Règles | Trois niveaux : incident, analyse, action. Douze critères d'acceptation | Les huit points ouverts : filtres, pagination… |
| Maquette | Arborescence dépliable, zone de filtres, colonnes par niveau | Les colonnes, à faire valider. Joignez la maquette du 23/10 |
| Code | Une page Angular à créer ; la page de détail et l'endpoint existent | L'endpoint rend-il une liste ? Sinon, le périmètre change |
| Tests | CA1 à CA12, déjà écrits « étant donné, quand, alors » | Un test par critère décidé, pas par critère ouvert |
| Revue, doc | Le périmètre et le hors périmètre sont écrits | Rien hors du périmètre |

Ce qui change par rapport au pipeline HelpDesk :

- Le rôle `regles` lit le cahier des charges et vos règles Angular (la charte CIMAG 19). Il marque chaque point ouvert « À CONFIRMER » et s'arrête s'il en reste : pour ce ticket, mieux vaut un arrêt qu'une décision par défaut.
- Un rôle `maquette` en plus : une page HTML statique, qu'une personne valide avant le rôle `dev`.
- Le rôle `testeur` écrit un test par critère d'acceptation décidé. Le contrôle de couverture utilise votre commande de test Angular.
- La condition de fin : votre commande de test sort en 0 ; la revue n'a aucun constat important ; aucun fichier hors du périmètre du ticket n'est modifié (`git diff --name-only`).

**C'est réussi quand** les huit points ouverts sont tranchés avant le lancement, et que le ticket est livré dans son périmètre.
