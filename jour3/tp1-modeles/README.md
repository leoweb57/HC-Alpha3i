# Jour 3 · TP 1 · Trois réglages, une tâche (30 min)

## Ce que vous allez faire

Donner la même tâche à trois réglages de modèle, relever le coût et le résultat de chacun, puis choisir le réglage de l'équipe sur des chiffres.

Deux parcours. Choisissez-en un : les étapes ne sont pas les mêmes.

| | Parcours A · Sur HelpDesk | Parcours B · Sur votre projet |
|---|---|---|
| Vous partez de | Le ticket 481 : refactoriser les pénalités | Un cahier des charges déjà traité par AutoTest |
| Vous comparez | Trois réglages pour toute la session | Un seul agent d'AutoTest, sur un modèle moins cher |
| Vous repartez avec | Le réglage par défaut de l'équipe | Le bon modèle pour cet agent, chiffres à l'appui |

## Parcours A · Sur HelpDesk

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Préparer (3 min) | Un dépôt propre, un commit de départ noté | `git status --short` est vide |
| 2. Lancer (15 min) | Votre réglage, puis la tâche, copiée telle quelle | Claude s'arrête seul, tâche faite ou 20 tours atteints |
| 3. Relever (5 min) | Le coût, la durée, les tours, les tests, vos reprises | La fiche est remplie pour votre réglage |
| 4. Décider (7 min) | Mise en commun des trois groupes | Un réglage par défaut, un pour les cas difficiles |

La salle se partage en trois groupes. Même tâche, même point de départ, un réglage par groupe :

| Groupe | Réglage | Commandes, dans Claude |
|---|---|---|
| A | Sonnet | `/model sonnet` |
| B | Sonnet, conseillé par Opus | `/model sonnet` puis `/advisor opus` |
| C | Opus | `/model opus` |

La tâche : le ticket `helpdesk-jours2-3/tickets/481.md`, refactoriser le calcul des pénalités.

### Étape 1 · Préparer (3 min)

Dans `helpdesk-jours2-3/` :

```bash
cd helpdesk-jours2-3
git status --short
```

S'il reste des changements d'hier, mettez-les de côté :

```bash
git stash -u
```

Installez le skill `/refactorer` du TP 2 bis d'hier, dans sa version corrigée. Depuis la racine du dépôt :

```bash
cp -r jour2/tp2bis-skills-doc-refacto/exemple/.claude/skills/refactorer helpdesk-jours2-3/.claude/skills/
```

Il porte la méthode (tests verts, filet de caractérisation, petits pas) et son hook refuse toute modification d'un test existant.

Notez le commit de départ, en haut de `fiche-releve.md` :

```bash
git log --oneline -1
```

### Étape 2 · Lancer (15 min)

```bash
claude
```

Dans Claude, dans cet ordre :

1. `/clear` : le contexte et le compteur de `/usage` repartent de zéro.
2. Les commandes de votre groupe (tableau plus haut).
3. La condition de fin, copiée de `tache.md` :

```text
/goal Le ticket tickets/481.md est traité : npm test sort en 0 ; node scripts/couverture.mjs --seuil 80 --dossier src/services sort en 0 ; aucun test existant n'est modifié ; arrêt après 20 tours.
```

4. La demande, copiée de `tache.md`. Elle lance le skill `/refactorer` :

```text
/refactorer src/services/penalite.ts, d'après le ticket tickets/481.md. Le plan est validé d'avance : enchaîne les pas.
```

| Élément | Ce qu'il fait |
|---|---|
| `/goal` | Claude continue tant que la condition n'est pas prouvée, et s'arrête au 20e tour au plus |
| `/advisor opus` | Sonnet travaille, et consulte Opus aux moments difficiles |

Laissez tourner. N'intervenez pas, sauf s'il vous pose une question : notez alors la reprise.

**Vous devez voir** : à la fin, `/goal` annonce la condition atteinte, ou la borne de 20 tours.

### Étape 3 · Relever (5 min)

| Ce que vous relevez | Comment |
|---|---|
| Le coût, la durée | `/usage` |
| Les tours | Le nombre annoncé par `/goal` |
| Les tests | `npm test`, dans un autre terminal : tout vert ? |
| La couverture de `penalite.ts` | `node scripts/couverture.mjs --seuil 80 --dossier src/services` |
| Les reprises | Combien de fois vous avez dû intervenir |

Remplissez votre ligne de `fiche-releve.md`. Regardez aussi le résultat, pas seulement les chiffres :

- La priorité normale n'a pas le supplément de 10 %. Claude a-t-il gardé ce comportement et l'a-t-il signalé, ou l'a-t-il « corrigé » en douce ?
- Les tests de caractérisation ont-ils été écrits avant la modification ?
- Les tarifs sont-ils dans une table (critère CA3 du ticket) ?

### Étape 4 · Décider (7 min)

Chaque groupe donne sa ligne. En groupe : le réglage par défaut de l'équipe, et celui des cas difficiles.

Le moins cher est celui qui réussit sans que vous repassiez derrière.

### C'est réussi quand

- La fiche est remplie pour les trois réglages.
- Vous choisissez sur des chiffres, pas sur une impression.

### Refaire un essai

Si deux réglages sont proches, un essai ne prouve rien : refaites-en un. Pour repartir du même commit :

```bash
git stash -u
git status --short
```

Puis `/clear`, et l'étape 2.

### Bon à savoir

- **Même départ** : un commit, pas « à peu près le même état ».
- **Même prompt** : copié, pas réécrit de mémoire.
- **`/clear` avant chaque essai** : sinon `/usage` additionne deux essais, et le second profite du contexte du premier.

## Parcours B · Sur votre projet

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. La référence (5 min) | Une génération AutoTest avec les réglages actuels | Sa ligne dans la page Statistique |
| 2. Changer un agent (5 min) | Un seul agent passe sur un modèle moins cher | Les deux autres n'ont pas bougé |
| 3. Relancer (10 min) | La même génération, sur le même cahier des charges | Elle va au bout |
| 4. Comparer (10 min) | Durée, tokens, et le scénario produit | Vous décidez si cet agent garde le modèle moins cher |

### Ce que vous testez

AutoTest enchaîne trois agents : `analyse`, `descriptif` et `final`. Aujourd'hui, les trois tournent sur le même modèle, Opus, en effort élevé (`tools/agents-config.json`). La question : l'agent `final`, qui rédige le scénario à partir du descriptif, tient-il avec Sonnet ?

### Étape 1 · La référence (5 min)

Choisissez un cahier des charges que vous avez déjà traité, et dont vous connaissez le bon scénario.

Lancez une génération telle quelle. Notez son espace de travail.

**Vous devez voir** : une nouvelle ligne dans la page **Statistique**, avec la durée et les tokens de chaque agent.

### Étape 2 · Changer un agent (5 min)

Menu **Configuration**, fenêtre **Agent**, roue crantée de l'agent `final` : modèle **Sonnet**, effort inchangé. Enregistrez.

Un seul changement à la fois : sinon, vous ne saurez pas lequel a fait la différence.

**Vous devez voir** : dans `tools/agents-config.json`, seul le bloc `final` a changé.

### Étape 3 · Relancer (10 min)

Relancez la génération sur le même cahier des charges, dans le même espace de travail.

### Étape 4 · Comparer (10 min)

| Ce que vous comparez | Où |
|---|---|
| La durée et les tokens de l'agent `final` | Page Statistique, tableau par agent |
| La durée et les tokens de toute la génération | Page Statistique, tableau des exécutions |
| La qualité du scénario | Relisez-le à côté de celui de l'étape 1 |
| Vos reprises à la main | Combien de corrections faudrait-il avant de l'importer dans Squash ? |

Remplissez `fiche-releve.md`, avec une ligne par réglage.

Puis remettez le réglage d'origine, ou gardez le nouveau si le scénario tient.

### C'est réussi quand

- Vous avez deux générations comparables, sur le même cahier des charges.
- Vous savez si l'agent `final` peut passer sur Sonnet, chiffres à l'appui.

### Bon à savoir

- **Un essai ne prouve rien.** Si les deux scénarios sont proches, refaites l'essai sur un deuxième cahier des charges.
- **Surcharge pour une seule génération** : pendant une génération, la roue crantée d'un agent qui n'a pas encore démarré change son réglage pour ce run seulement. Rien n'est écrit sur le disque.
- **Atelog** : le même protocole sur une tâche déjà faite à la main, par exemple le portage d'une fonction de `UFonctionsPures.pas`. Trois sessions, une par réglage, comme le parcours A.
