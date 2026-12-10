# Jour 3 · TP 2 · Un pipeline piloté par une condition de fin (45 min)

## Ce que vous allez faire

Compléter un pipeline de quatre agents et un skill qui les enchaîne, puis lui confier un ticket du début à la fin, sans intervenir.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Installer (5 min) | Vous copiez les agents et le skill dans HelpDesk | `/agents` montre les quatre rôles |
| 2. Les rôles (10 min) | Vous remplissez deux trous par agent | Chaque agent a ses outils, sa borne, son interdit |
| 3. Les portes (10 min) | Vous complétez trois passages de `/livrer` | Chaque échec a un retour, et un nombre de retours |
| 4. Lancer (20 min) | La condition de fin, puis `/livrer 482` | Le ticket est livré sans vous |

Le ticket : `helpdesk-jours2-3/tickets/482.md`, rouvrir un ticket clos. Sept critères d'acceptation, un point ouvert.

## Étape 1 · Installer (5 min)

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

## Étape 2 · Les rôles (10 min)

Ouvrez les quatre fichiers de `.claude/agents/`. Chaque trou est marqué `TROU 1` ou `TROU 2`.

| Agent | Trou 1 | Trou 2 |
|---|---|---|
| `regles` | `tools` : le minimum pour lire le code et écrire un fichier | `model` : écrire une spec, c'est décider |
| `dev` | `tools` : il écrit du code et lance le linter | Ce qu'il ne doit pas toucher, et pourquoi |
| `testeur` | `maxTurns` : une borne pour ce rôle | Que faire quand un test échoue à cause du code |
| `relecteur` | `tools` : il signale, il ne corrige pas | La première ligne de `revue.md`, lisible par un script |

`tools` s'écrit comme une liste : `Read, Grep, Glob, Write`.

Pour le relecteur, la première ligne doit permettre de trancher sans tout relire. La condition de fin de l'étape 4 attend : `Constats importants : 0`.

## Étape 3 · Les portes (10 min)

Ouvrez `.claude/skills/livrer/SKILL.md`. Trois passages sont marqués `À COMPLÉTER`.

| Passage | La question | Une piste |
|---|---|---|
| Étape 4, la porte | Quel script, quel seuil ? Que faire en cas d'échec, combien de fois ? | `npm test`, puis `node scripts/couverture.mjs --seuil 80 --modifies` |
| Étape 5, la revue | Que faire d'un constat important, combien de fois ? | Retour au `dev`, une fois |
| Étape 6, le résumé | Qu'afficher pour que `/goal` puisse juger ? | Les sorties des scripts, le nombre de constats |

Un retour sans limite, c'est une boucle sans fin. Donnez toujours un nombre.

Relancez Claude (`/exit`, puis `claude`) : les agents et les skills sont lus au démarrage.

## Étape 4 · Lancer (20 min)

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

## C'est réussi quand

- Le ticket 482 est livré sans que vous interveniez, en moins de 25 tours.
- La couverture des fichiers modifiés est au moins de 80 %, la revue n'a aucun constat important.
- Vous avez lu le point « À CONFIRMER » de la spec.

Gardez la branche : le TP 5 part de `docs/pipeline/482/`.

## Exemple

`exemple/.claude/` : les quatre agents et le skill, complets. Si le temps manque, copiez-les à la place des vôtres et passez à l'étape 4 :

```bash
cp -r ../jour3/tp2-pipeline/exemple/.claude/. .claude/
```

## Ce que chaque pièce apporte

| Pièce | Ce qu'elle garantit | Ce qu'elle ne garantit pas |
|---|---|---|
| Un agent par rôle | Un contexte neuf, des outils comptés | Qu'il respecte sa consigne (« pas `src/` ») |
| Des fichiers entre les rôles | Une trace relisible, une étape relançable seule | Que le fichier dise vrai |
| Le script de couverture | Un chiffre exact, un code de sortie | Que les tests vérifient quelque chose |
| Les retours comptés | Pas de boucle sans fin | Que deux retours suffisent |
| `/goal` | Un tour de plus tant que la preuve manque | Rien que la conversation ne montre pas |

## Sur votre projet

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- **Le portage du modèle horaire** : le même pipeline, avec un script qui compare l'ancien et le nouveau code comme porte. Le guide : [`alpha3i/jour3/module2-tp2-pipeline/portage-modele-horaire.md`](../../alpha3i/jour3/module2-tp2-pipeline/portage-modele-horaire.md). Le principe, sur un exemple jouet : `exemple/porte-portage/`.
- **Le ticket #5589** : ce qu'il faut régler avant de le lancer dans le pipeline. Le guide : [`alpha3i/jour3/module2-tp2-pipeline/ticket-5589-avant-de-lancer.md`](../../alpha3i/jour3/module2-tp2-pipeline/ticket-5589-avant-de-lancer.md).
- Commencez par deux rôles (code, revue) et une porte. Ajoutez un rôle quand vous savez ce qu'il rend.
- Un cahier des charges avec des points ouverts : tranchez-les avant de lancer. Le pipeline va vite dans la direction qu'on lui donne, bonne ou mauvaise.
