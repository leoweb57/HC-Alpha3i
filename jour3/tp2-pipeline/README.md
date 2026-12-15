# Jour 3 · TP 2 · Un pipeline d'agents, du ticket au code relu

## Ce que vous allez faire

Monter un pipeline : des agents qui travaillent à la suite, chacun sur une seule tâche, et un skill qui les enchaîne. Puis lui confier le ticket 482 de HelpDesk, de la spec jusqu'au code relu, sans intervenir.

Le ticket : `helpdesk-jours2-3/tickets/482.md`, rouvrir un ticket clos. Sept critères d'acceptation, un point ouvert.

**À la fin**, `/livrer 482` produit, sans vous :

- une spec, avec le point ouvert tranché par défaut et signalé ;
- le code et les tests ;
- une couverture d'au moins 80 % sur les fichiers modifiés ;
- une revue faite par un agent qui n'a pas écrit le code.

| Étape | Ce que vous faites |
|---|---|
| 1. Préparer | Une branche, le ticket lu, le script de couverture essayé à la main |
| 2. L'agent `regles` | Il écrit la spec |
| 3. Essayer un agent seul | La spec du 482, et son point ouvert |
| 4. L'agent `dev` | Il code la spec, rien d'autre |
| 5. L'agent `testeur` | Il écrit les tests, avec les conventions de l'équipe |
| 6. L'agent `relecteur` | Il relit sans pouvoir modifier |
| 7. Le chef d'orchestre | Le skill `/livrer`, qui enchaîne les agents |
| 8. Les contrôles | Ce qui décide si on passe à l'étape suivante |
| 9. Lancer | `/livrer 482`, sans intervenir |
| 10. La condition de fin | `/goal`, si une passe ne suffit pas |
| 11. Reprendre une étape | Relancer un seul agent, à partir des fichiers |

Pour chaque étape : le besoin, pourquoi, les pièges. Lisez d'abord « Ce qu'il faut savoir avant de commencer » : tout ce dont vous avez besoin y est. Les formats sont ceux de lundi (agents) et d'hier (skills). À la fin, une grille à cocher, puis la solution.

## Le pipeline à construire

| Agent · `.claude/agents/` | Ce qu'il fait | Il passe au suivant |
|---|---|---|
| 1 · `regles` | Lit le ticket et les règles, écrit la spec | `docs/pipeline/482/SPEC.md` |
| 2 · `dev` | Implémente la spec | le diff, dans git |
| 3 · `testeur` | Écrit et lance les tests | `docs/pipeline/482/rapport-tests.md` |
| 4 · un script, pas un agent | Compare la couverture au seuil | un code de sortie |
| 5 · `relecteur` | Relit le diff | `docs/pipeline/482/revue.md` |

Et `/livrer`, qui les lance dans l'ordre. `/livrer` est un **skill**, pas un agent : il tourne dans votre session, et c'est lui qui pilote.

```mermaid
flowchart LR
    L["/livrer 482 · un skill<br/>dans votre session : délègue,<br/>lance le script, compte les retours"]

    R["1 · regles<br/>opus<br/>écrit la spec"]
    D["2 · dev<br/>sonnet<br/>code la spec"]
    T["3 · testeur<br/>sonnet<br/>écrit les tests"]
    C{"4 · script<br/>couverture ≥ 80 % ?"}
    V["5 · relecteur<br/>opus<br/>relit sans modifier"]
    F(["résumé affiché<br/>/goal le juge"])

    L -.délègue.-> R & D & T & V
    L -.lance.-> C

    R -- SPEC.md --> D
    D -- le diff --> T
    T -- rapport-tests.md --> C
    C -- oui --> V
    C -- "non : 2 fois au plus" --> T
    V -- "constat important : 1 fois" --> D
    V -- revue.md --> F

    DOC["agent doc<br/>en parallèle des tests"]:::option
    D -. si besoin .-> DOC

    classDef option stroke-dasharray: 4 4
```

Le skill tient le plan. Chaque agent ne connaît que son étape, et ne voit pas votre conversation : il lit les fichiers du précédent.

Pour écrire un agent, vous pouvez utiliser `/agents`, ou demander à Claude de l'écrire. Dans les deux cas, relisez chaque ligne : c'est vous qui en répondez.

## Ce qu'il faut savoir avant de commencer

### Le pilote : un skill

- `/livrer` connaît tout le déroulé. Chaque agent ne connaît que son étape.
- Il ne code pas, ne teste pas, ne relit pas : il délègue, lance les scripts, compte les retours.
- `disable-model-invocation: true` : c'est vous qui lancez une livraison, pas Claude de sa propre initiative.
- Un agent démarre dans une conversation vierge : le skill doit tout mettre dans la consigne (le ticket, les chemins des fichiers).
- C'est une consigne : Claude la suit le plus souvent, sans garantie. Pour un enchaînement garanti à l'identique, il faut un workflow.

### Des fichiers entre les agents, pas des résumés

Chaque agent écrit dans `docs/pipeline/482/`. Un fichier :

- **se relit** : par vous, par l'agent suivant, par la CI ;
- **survit à `/compact`** : un résumé s'oublie ;
- **permet de reprendre** : une étape échoue, on la relance seule ;
- **sert de preuve** : affiché, il permet à `/goal` de juger.

### Un bon agent de pipeline

| Champ | Ce qu'on y met |
|---|---|
| `tools` | Le minimum. Le relecteur n'a ni `Edit` ni `Write` sur le code |
| `model` | `opus` là où l'on décide (la spec, la revue), `sonnet` là où l'on exécute |
| `maxTurns` | Une borne par agent : un agent qui tourne en rond s'arrête |
| `skills` | Les skills chargés dès le départ (les conventions de test) |
| `hooks` | Les hooks de cet agent seulement : un interdit imposé, pas seulement écrit |
| Le corps | Ce qu'il lit, ce qu'il ne touche pas, ce qu'il rend |

« Ne touche pas à `src/` » est une consigne, pas une garantie. Pour l'imposer : un hook dans l'en-tête de l'agent. Pour le vérifier après coup : `git diff --name-only`.

### Un contrôle : trois façons de l'imposer

| Où | Comment | Ce que ça vaut |
|---|---|---|
| Dans une étape du skill | Un script rend un code de sortie ; Claude applique la règle écrite | Suivi, sans garantie |
| Dans les réglages | Un hook `SubagentStop` ou `Stop` refuse la fin (code 2) tant que le seuil n'est pas atteint | Imposé |
| Pour la session | `/goal` : après chaque tour, un modèle juge ce que la conversation montre | Jugé |

Un seuil de couverture est un chiffre : c'est un script qui le lit, pas un modèle.

### Le skill et la condition de fin

- Le skill fait **une** passe. Si tout passe, c'est fini.
- Sinon, `/goal` relance un tour tant que la condition n'est pas remplie, avec la raison du verdict.
- L'évaluateur ne lit que la conversation : c'est le résumé affiché à la fin du skill qui rend la condition jugeable.

### Six bornes

| Borne | Où |
|---|---|
| `maxTurns` | Dans l'en-tête de chaque agent |
| Des retours comptés | « deux fois au plus », puis arrêt et compte rendu |
| Une limite de tours | Dans la condition de `/goal` : « arrêt après 25 tours » |
| Peu d'outils | Le relecteur lit. Aucun agent ne pousse |
| Un worktree | `claude -w ticket-482` : votre copie de travail reste propre |
| Une personne | Elle lit la revue, pousse la branche, ouvre la merge request |

### Le relecteur

La recette de Code Review, le service de revue d'Anthropic :

1. **Chercher** sous plusieurs angles : logique, sécurité, tests.
2. **Vérifier** chaque constat, avec une preuve `fichier:ligne`.
3. **Classer** : important ou détail, sans doublon.
4. **Publier** peu de constats, pas de remarques de style.

Il travaille dans un contexte neuf, en lecture seule, avec des consignes de revue écrites et un modèle fort.

## Étape 1 · Préparer

**Le besoin.** Un endroit propre où le pipeline peut travailler, et un ticket que vous connaissez.

**Pourquoi.** Le pipeline va modifier `src/`, `tests/` et `docs/`. Sur une branche, vous pouvez tout jeter. Et sans avoir lu le ticket, vous ne saurez pas juger ce qu'il produit.

**À vous.**

- Dans `helpdesk-jours2-3/`, partez d'un dépôt propre, sur une nouvelle branche `pipeline-482`.
- Lisez le ticket 482. Repérez les sept critères et le point ouvert.
- Lancez le script de couverture à la main, sur les fichiers modifiés seulement : `node scripts/couverture.mjs --seuil 80 --modifies`. Lisez son en-tête pour comprendre ses options.

**Les pièges.**

- **Des fichiers modifiés d'hier.** Le script `--modifies` les compterait. Mettez-les de côté avant.
- **Un agent `relecteur` existe déjà.** C'est celui de lundi. Vous allez le remplacer par celui du pipeline.

## Étape 2 · L'agent `regles`

**Le besoin.** Une spec écrite avant le code : les règles, les fichiers à toucher, un cas de test par critère, le hors périmètre, et les points ouverts.

**Pourquoi.** Chaque agent suivant lit ce fichier. C'est le contrat. Un résumé passé d'agent en agent se déforme ; un fichier se relit.

**À vous.** Écrivez `.claude/agents/regles.md`.

- Quels outils ? Il lit le code et écrit un seul fichier.
- Quel modèle ? Écrire une spec, c'est décider (module 1).
- Une borne : combien de tours au plus ?
- Ce qu'il fait d'un point ouvert du ticket.
- Ce qu'il fait si le ticket se contredit.

**Indice.** Cinq champs suffisent dans l'en-tête : `name`, `description`, `tools`, `model`, `maxTurns`. Pas de hook : sans `Edit`, il ne peut pas modifier le code.

**Les pièges.**

- **`Edit` dans ses outils.** Il pourrait toucher au code. Il ne doit écrire que dans `docs/pipeline/`.
- **Le point ouvert tranché en silence.** L'agent doit le signaler, sinon personne ne le verra.
- **Une description vague.** C'est elle que Claude lit pour choisir l'agent.

## Étape 3 · Essayer un agent seul

**Le besoin.** Vérifier un agent avant de l'enchaîner aux autres.

**Pourquoi.** Dans un pipeline, une spec ratée fait rater tout le reste. Un agent essayé seul se corrige vite.

**À vous.**

- Relancez Claude : les agents sont lus au démarrage.
- Demandez à Claude d'utiliser l'agent `regles` pour le ticket 482.
- Ouvrez `docs/pipeline/482/SPEC.md`. Le point ouvert est-il tranché et signalé ? Chaque critère a-t-il son cas de test ?
- Pendant que l'agent travaille, ouvrez `/tasks`, puis Entrée : sa transcription. Cherchez la consigne que Claude lui a écrite.

**Les pièges.**

- **L'agent ne voit pas votre conversation.** Tout ce qu'il doit savoir est dans sa définition et dans la consigne que Claude lui écrit. Si la spec manque d'une information, c'est là qu'il faut regarder.
- **Corriger la spec à la main.** Corrigez plutôt l'agent, puis relancez : sinon, le prochain ticket aura le même défaut.

## Étape 4 · L'agent `dev`

**Le besoin.** Un agent qui implémente la spec, et rien d'autre.

**Pourquoi.** S'il écrit aussi les tests, il écrira des tests qui passent sur son code, même faux.

**À vous.** Écrivez `.claude/agents/dev.md`.

- Ce qu'il lit : la spec, et les règles du projet.
- Ce qu'il ne touche pas, et pourquoi.
- Ce qu'il lance pour vérifier son code, sans les tests.
- Ce qu'il fait quand on lui renvoie un constat de revue ou un test rouge.
- Ce qu'il rend à la fin.
- Rendez l'interdit sur `tests/` imposé, pas seulement écrit : un hook dans l'en-tête de l'agent.

**Indice.** Un agent peut porter ses propres hooks, dans son en-tête (champ `hooks`), comme un skill hier. Un hook `PreToolUse` sur `Edit|Write` reçoit le chemin du fichier dans `tool_input.file_path`. Un code de sortie 2 refuse l'outil, et le message sur stderr revient à l'agent. Un seul petit script, qui prend le dossier interdit en argument, sert à `dev` et au testeur.

**Les pièges.**

- **« Ne touche pas à `tests/` » est une consigne.** Elle est suivie le plus souvent, sans garantie. Le hook l'impose.
- **Le hook ne voit pas `Bash`.** Un `sed` lancé par `Bash` passe à côté. Le contrôle git de l'étape 8 l'attrape.
- **Le hors périmètre.** Le ticket l'écrit : l'agent ne doit pas faire l'interface web « en passant ».

## Étape 5 · L'agent `testeur`

**Le besoin.** Un agent qui écrit un test par cas de la spec, avec les conventions de l'équipe.

**Pourquoi.** Les conventions (Vitest, `maintenant` passé en argument, la base rechargée avant chaque test) ne sont pas dans le ticket. Un skill de référence les donne à l'agent dès le départ.

**À vous.**

- Écrivez un skill `conventions-tests`, que personne ne lance à la main : une connaissance de fond. Mettez-y les conventions de test de HelpDesk (lisez `tests/` pour les trouver).
- Écrivez `.claude/agents/testeur.md`, qui précharge ce skill.
- Ce qu'il fait quand un test échoue à cause du code.
- Ce qu'il écrit dans `rapport-tests.md`.
- Le même hook qu'à l'étape 4, cette fois sur `src/`.

**Indice.** Deux champs font le travail : `skills` dans l'en-tête de l'agent, pour précharger le skill ; `user-invocable: false` dans l'en-tête du skill, pour le cacher du menu `/`.

**Les pièges.**

- **Le testeur qui corrige le code.** Il finit par réécrire le code pour faire passer ses tests. Il signale, il ne corrige pas.
- **Modifier un test existant.** Un test existant qui casse, c'est un comportement qui a changé : c'est à signaler.
- **Le skill de conventions visible dans le menu `/`.** Il n'est pas fait pour être lancé à la main. Un champ de l'en-tête le cache.

## Étape 6 · L'agent `relecteur`

**Le besoin.** Une revue faite par un agent qui n'a pas écrit le code, et qui ne peut pas le modifier.

**Pourquoi.** L'auteur relit avec ses propres angles morts. Un contexte neuf ne les a pas.

**À vous.** Remplacez `.claude/agents/relecteur.md`.

- Quels outils ? Il signale, il ne corrige pas. Mais il écrit `revue.md`.
- Quel modèle ? Relire, c'est décider.
- Ses angles : la logique, la sécurité, les tests.
- Chaque constat avec sa preuve `fichier:ligne`, classé important ou détail.
- Une première ligne de `revue.md` qu'un script ou `/goal` peut lire sans tout relire.

**Indice.** Pas de hook : sans `Edit`, il ne modifie pas le code. `Write` ne lui sert qu'à écrire `revue.md`. Une première ligne du genre `Constats importants : N` se lit d'un coup d'œil.

**Les pièges.**

- **Le champ `memory`.** Dès qu'il est activé, l'agent reçoit `Read`, `Write` et `Edit`. Un relecteur avec mémoire n'est plus en lecture seule.
- **Des constats inventés.** Sans consigne, un relecteur trouve toujours quelque chose. Dites-lui qu'il a le droit d'écrire « rien à signaler ».

## Étape 7 · Le chef d'orchestre

**Le besoin.** Un skill qui lance les quatre agents dans l'ordre, et que vous seul pouvez lancer.

**Pourquoi.** Le skill connaît tout le déroulé ; chaque agent ne connaît que son étape. Et une livraison ne doit pas partir parce que Claude l'a jugé utile.

**À vous.** Écrivez `.claude/skills/livrer/SKILL.md`.

- Il reçoit un numéro de ticket.
- Il ne code pas, ne teste pas, ne relit pas : il délègue.
- À chaque délégation, il donne le numéro du ticket et les chemins des fichiers à lire.
- Il finit par un résumé : les fichiers modifiés, la couverture, le nombre de constats importants, les points à confirmer.

**Indice.** Trois champs dans l'en-tête : `description`, `argument-hint`, `disable-model-invocation`. Dans le corps, `$0` est le premier argument : le numéro du ticket. Écrivez les étapes numérotées, une phrase chacune : « Délègue à `regles` : … ».

**Les pièges.**

- **Un agent ne voit pas la conversation du skill.** Le skill doit dire à Claude de tout mettre dans la consigne.
- **Le résumé oublié.** Sans lui, vous devez ouvrir quatre fichiers pour savoir où en est le ticket. Et `/goal` ne pourra rien juger (étape 10).

## Étape 8 · Les contrôles

**Le besoin.** Entre deux étapes, quelque chose décide si on passe. Pas l'avis d'un agent : une commande, ou une revue.

**Pourquoi.** Un seuil de couverture est un chiffre : c'est un script qui le lit, pas un modèle. Et un retour en arrière sans limite, c'est une boucle sans fin.

**À vous.** Dans `/livrer`, ajoutez :

- après le testeur : les tests et le script de couverture. Que faire en cas d'échec, combien de fois ?
- après le relecteur : que faire d'un constat important, combien de fois ?
- un contrôle de la consigne de `dev` et du testeur : une commande git qui montre si un fichier interdit a été touché.
- ce que fait le skill quand un retour de trop arrive.

**Indice.** Le skill dit à Claude de lancer la commande, d'afficher sa sortie, et ce qu'il fait selon le résultat. Une étape de contrôle tient en trois lignes : la commande, l'affichage, la règle (« Échec : retour à l'étape 3, deux fois au plus »).

**Les pièges.**

- **Un retour sans nombre.** Deux agents peuvent se renvoyer la balle longtemps. Écrivez toujours « deux fois au plus ».
- **Lire la sortie au lieu du code de sortie.** Le script dit oui ou non par son code de sortie : faites-le afficher.

## Étape 9 · Lancer

**Le besoin.** Le ticket 482, de la spec à la revue, sans vous.

**Pourquoi.** C'est le but : vous ne relisez qu'à la fin, ce que les contrôles n'ont pas pu juger.

**À vous.**

- Effacez `docs/pipeline/482/` de l'étape 3 : le pipeline repart de zéro.
- Relancez Claude, `/clear`, puis `/livrer 482`.
- Laissez tourner. Ne répondez pas à sa place : s'il s'arrête, lisez pourquoi.

**Les pièges.**

- **Les demandes d'autorisation.** Le pipeline lance `npm` et `node`. Acceptez-les avec « ne plus demander », ou passez en mode auto avant de lancer.
- **Intervenir « pour aider ».** Si vous corrigez à la main, vous ne savez plus si le pipeline marche.

## Étape 10 · La condition de fin

**Le besoin.** Si une passe ne suffit pas, Claude continue jusqu'à ce que la preuve soit là.

**Pourquoi.** Le skill fait une passe. La condition dit où s'arrêter. Il faut les deux.

**À vous.**

- Lisez le résumé de `/livrer`. Tout est-il vert ?
- Si non, écrivez une condition `/goal` vérifiable : les tests, la couverture, la première ligne de la revue, aucun test existant modifié, et une borne en tours.
- Regardez les verdicts : `Ctrl+O` pour le détail, `/goal` pour l'état.

**Les pièges.**

- **Mettre `/livrer` dans la condition.** Le skill ne se lance qu'à la main : Claude ne peut pas l'appeler lui-même. Une condition qui le demande tourne en rond jusqu'à l'arrêt forcé.
- **Une preuve restée dans un fichier.** L'évaluateur ne lit que la conversation. Ce qui n'est pas affiché ne compte pas.
- **« Aucun test existant n'est modifié ».** Un fichier de test existant apparaît modifié quand le testeur y ajoute des tests : c'est normal. Ce qui compte, c'est qu'aucun test déjà écrit n'ait changé. `git diff tests/` le montre.

## Étape 11 · Reprendre une étape

**Le besoin.** Refaire une seule étape, sans relancer tout le pipeline.

**Pourquoi.** C'est l'intérêt des fichiers entre les agents : chaque étape repart de ce qui est écrit, pas d'une conversation.

**À vous.**

- Effacez `docs/pipeline/482/revue.md`.
- Demandez à Claude de relancer seulement le relecteur sur ce ticket.
- Comparez les deux revues.
- Puis lisez le « À CONFIRMER » de la spec : c'est à vous de trancher.
- Gardez la branche : le TP 5 part de `docs/pipeline/482/`.

**Les pièges.**

- **Deux revues différentes.** C'est normal : un modèle ne répond pas deux fois pareil. Un constat important qui n'apparaît qu'une fois mérite qu'on le vérifie à la main.

## Grille à cocher

- [ ] Le travail est sur une branche, partie d'un dépôt propre.
- [ ] `regles` n'a pas `Edit`, et signale le point ouvert.
- [ ] La spec a un cas de test par critère, et le point ouvert est marqué.
- [ ] Vous avez ouvert la transcription d'un agent (`/tasks`).
- [ ] `dev` ne touche pas `tests/`, et un hook l'impose.
- [ ] `conventions-tests` est préchargé par `testeur`, et absent du menu `/`.
- [ ] `testeur` signale un test rouge sans corriger le code, et un hook lui interdit `src/`.
- [ ] `relecteur` n'a ni `Edit` ni `memory`, et sa première ligne se lit seule.
- [ ] `/livrer` ne se lance qu'à la main, et délègue chaque étape.
- [ ] Chaque contrôle a un nombre de retours.
- [ ] Une commande git vérifie les fichiers interdits.
- [ ] Le résumé final affiche tout ce que `/goal` doit juger.
- [ ] Le ticket 482 est livré sans que vous interveniez.
- [ ] Vous avez relancé une étape seule, à partir des fichiers.
- [ ] Vous avez tranché le point « À CONFIRMER ».

## Pour aller plus loin

- **Le ticket 483 en arrière-plan.** Lancez une deuxième session sur le ticket 483, en arrière-plan, et suivez les deux dans agent view (`claude agents`). Chacune dans sa copie : sinon, les deux pipelines se marchent dessus.
- **Un contrôle imposé.** Remplacez le contrôle de couverture du skill par un hook `SubagentStop` qui refuse la fin du testeur tant que le seuil n'est pas atteint.

## Solution

La solution complète est dans `exemple/.claude/` : les quatre agents, leurs hooks, `/livrer` et `conventions-tests`. Si le temps manque, copiez-la et passez à l'étape 9.

### Essayer la solution telle quelle

Depuis la racine du dépôt :

```bash
cd helpdesk-jours2-3
git status --short                                   # vide ; sinon : git stash -u
git switch -c pipeline-482
cp -r ../jour3/tp2-pipeline/exemple/.claude/. .claude/
claude
```

Puis, dans Claude : `/livrer 482`. Acceptez les commandes `npm`, `node` et `git diff`.

**Vous devez obtenir**, dans `docs/pipeline/482/` : `SPEC.md`, `rapport-tests.md` et `revue.md`. Et, à la fin, un résumé : les fichiers modifiés, la sortie du script de couverture, le nombre de constats importants, les points « À CONFIRMER ».

La copie remplace l'agent `relecteur` de lundi. Les réglages et les hooks de `.claude/settings.json` ne changent pas.

### Étape 1

```bash
git status --short          # vide ; sinon : git stash -u
git switch -c pipeline-482
node scripts/couverture.mjs --seuil 80 --modifies
```

Sans fichier modifié, le script n'a rien à juger. `--modifies` compare à `HEAD` : il ne juge que ce que le pipeline aura touché.

### Étape 2 · `regles`

`exemple/.claude/agents/regles.md`.

- `tools: Read, Grep, Glob, Write` : lire le code, écrire la spec. Pas d'`Edit`, pas de `Bash`.
- `model: opus` : la spec décide de tout le reste.
- `maxTurns: 20`.
- Le point ouvert : une décision par défaut, marquée « À CONFIRMER ».
- Un ticket qui se contredit : l'écrire en tête de la spec et s'arrêter.

### Étape 3

Le point ouvert (7 jours, ou 168 heures ?) doit apparaître dans la spec, tranché à 168 heures comme le propose le ticket, et marqué « À CONFIRMER ».

### Étape 4 · `dev`

`exemple/.claude/agents/dev.md`.

- `tools: Read, Grep, Glob, Edit, Write, Bash` : il code et lance le linter.
- `model: sonnet` : il exécute un plan écrit.
- Il lance `npm run lint` et `npm run typecheck`, pas les tests.
- Il ne touche pas `tests/` : les tests sont le travail de l'agent suivant. Un hook `PreToolUse` l'impose : `.claude/hooks/proteger-dossier.mjs tests/`.
- Un constat renvoyé : il corrige ce point précis, pas le reste.

### Étape 5 · `testeur` et `conventions-tests`

`exemple/.claude/agents/testeur.md` et `exemple/.claude/skills/conventions-tests/SKILL.md`.

- `skills: [conventions-tests]` dans l'en-tête de l'agent : le skill est chargé dès le départ.
- `user-invocable: false` dans le skill : il n'apparaît pas dans le menu `/`.
- `maxTurns: 30`.
- Le même hook, sur `src/`.
- Un test rouge à cause du code : il l'écrit dans le rapport, avec le fichier et la ligne en cause.

### Étape 6 · `relecteur`

`exemple/.claude/agents/relecteur.md`.

- `tools: Read, Grep, Glob, Write` : `Write` pour `revue.md` seulement, aucun `Edit`.
- `model: opus`.
- Première ligne : `Constats importants : N`.
- « Rien à signaler : écris-le. N'invente pas de constat. »
- Pas de `memory` : il recevrait `Edit`.

### Étapes 7 et 8 · `/livrer`

`exemple/.claude/skills/livrer/SKILL.md`.

- `disable-model-invocation: true` : vous seul le lancez.
- `argument-hint: "<ticket>"`, et `$0` pour le numéro.
- « Dans chaque délégation, donne le numéro du ticket et le chemin des fichiers à lire. Un agent ne voit pas cette conversation. »
- Après le testeur : `npm test`, puis `node scripts/couverture.mjs --seuil 80 --modifies`, sorties affichées. Échec : retour au testeur, deux fois au plus.
- Après le relecteur : un constat important, retour à `dev`, une fois.
- Un retour de trop : arrêt, et dire à quelle étape et pourquoi.
- Après `dev` : `git diff --name-only -- tests/`, sortie affichée, qui doit être vide. Il attrape ce que le hook ne voit pas (une modification par `Bash`).

### Étape 10 · La condition

```text
/goal node scripts/couverture.mjs --seuil 80 --modifies sort en 0 ; npm test sort en 0 ; la première ligne de docs/pipeline/482/revue.md est « Constats importants : 0 » ; aucun test existant n'est modifié ; arrêt après 25 tours.
```

`/goal` démarre un tour dès qu'il est posé : Claude reprend là où `/livrer` s'est arrêté, en relançant les agents qu'il faut.

### Ce que chaque pièce apporte

| Pièce | Ce qu'elle garantit | Ce qu'elle ne garantit pas |
|---|---|---|
| Un agent par tâche | Un contexte neuf, des outils comptés | Qu'il respecte sa consigne |
| Des fichiers entre les agents | Une trace relisible, une étape relançable seule | Que le fichier dise vrai |
| Le script de couverture | Un chiffre exact, un code de sortie | Que les tests vérifient quelque chose |
| Les retours comptés | Pas de boucle sans fin | Que deux retours suffisent |
| `/goal` | Un tour de plus tant que la preuve manque | Rien que la conversation ne montre pas |

## Sur votre projet

Le même pipeline s'adapte. Ce qui change, c'est le contrôle.

- **Un portage (Atelog).** Le contrôle n'est pas un seuil de couverture : c'est la comparaison des sorties de l'ancien et du nouveau code, sur les mêmes entrées. Remplacez l'étape de couverture de `/livrer` par un script qui rejoue les cas relevés et sort en erreur au premier écart. Le principe, sur un exemple jouet : `exemple/controle-portage/`.
- **Une page Angular depuis un ticket (Alpha 3i).** L'agent `regles` lit le cahier des charges et vos règles Angular. Il s'arrête s'il reste un point ouvert : sur ce ticket, mieux vaut un arrêt qu'une décision par défaut. Ajoutez un agent `maquette`, validé par une personne avant `dev`. Le contrôle : votre commande de test, et `git diff --name-only` pour rester dans le périmètre.
