# Jour 3 · TP 1 · Trois réglages, une tâche (30 min)

## Ce que vous allez faire

Donner la même tâche à trois réglages de modèle, relever le coût et le résultat de chacun, puis choisir le réglage de l'équipe sur des chiffres.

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

## Étape 1 · Préparer (3 min)

Dans `helpdesk-jours2-3/` :

```bash
cd helpdesk-jours2-3
git status --short
```

S'il reste des changements d'hier, mettez-les de côté :

```bash
git stash -u
```

Notez le commit de départ, en haut de `fiche-releve.md` :

```bash
git log --oneline -1
```

## Étape 2 · Lancer (15 min)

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

4. La demande, copiée de `tache.md` :

```text
Traite le ticket tickets/481.md. Écris d'abord les tests de caractérisation, lance-les, puis refactorise.
```

| Élément | Ce qu'il fait |
|---|---|
| `/goal` | Claude continue tant que la condition n'est pas prouvée, et s'arrête au 20e tour au plus |
| `/advisor opus` | Sonnet travaille, et consulte Opus aux moments difficiles |

Laissez tourner. N'intervenez pas, sauf s'il vous pose une question : notez alors la reprise.

**Vous devez voir** : à la fin, `/goal` annonce la condition atteinte, ou la borne de 20 tours.

## Étape 3 · Relever (5 min)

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

## Étape 4 · Décider (7 min)

Chaque groupe donne sa ligne. En groupe : le réglage par défaut de l'équipe, et celui des cas difficiles.

Le moins cher est celui qui réussit sans que vous repassiez derrière.

## C'est réussi quand

- La fiche est remplie pour les trois réglages.
- Vous choisissez sur des chiffres, pas sur une impression.

## Refaire un essai

Si deux réglages sont proches, un essai ne prouve rien : refaites-en un. Pour repartir du même commit :

```bash
git stash -u
git status --short
```

Puis `/clear`, et l'étape 2.

## Bon à savoir

- **Même départ** : un commit, pas « à peu près le même état ».
- **Même prompt** : copié, pas réécrit de mémoire.
- **`/clear` avant chaque essai** : sinon `/usage` additionne deux essais, et le second profite du contexte du premier.

## Sur votre projet

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- Prenez une tâche que vous avez déjà faite à la main : vous savez juger le résultat. Par exemple le portage d'une fonction de `UFonctionsPures.pas`, ou l'analyse d'une issue.
- Votre outil appelle Claude par l'Agent SDK ou l'API ? Changez le modèle d'une seule étape, rejouez la même entrée, comparez la sortie et le coût relevé par étape.
