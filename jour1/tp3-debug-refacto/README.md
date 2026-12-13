# Jour 1 · TP 3 · Déboguer, tester, refactoriser : essayer les outils (20 min)

## Ce que vous allez faire

On ne va pas déboguer, tester et refactoriser un projet jusqu'au bout : ce serait presque une journée de travail, propre aux contraintes de chaque projet. Ce chantier se fait à côté de la formation.

Ici, on essaie chaque outil du module sur un cas court, pour voir ce qu'il apporte. On n'installe rien de durable : les skills et les pipelines viennent mardi et mercredi.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Déboguer (7 min) | Vous faites trouver la cause de deux tests rouges, puis d'un bug caché | Les tests passent, un nouveau test montre le bug caché |
| 2. Tester (3 min) | `/verify` sur l'API | Un verdict, avec la preuve |
| 3. Refactoriser (7 min) | `/simplify` ou l'agent code-simplifier sur `penalite.ts` | Les mêmes tests passent avant et après |
| 4. Faire relire (3 min) | `/code-review` | Des remarques triées par gravité |

## Point de départ : au choix

- **Sur HelpDesk** : dans `helpdesk/`, `npm test` affiche deux tests rouges. Un troisième bug existe, qu'aucun test ne montre.
- **Sur votre projet** :
  - **myScore, le modèle horaire (Delphi)** : figer l'ancien code avec les sept cas relevés, et comparer ancien et nouveau avec `comparer.mjs`. Le guide : [`alpha3i/jour1/module3-tp3-figer/portage-modele-horaire.md`](../../alpha3i/jour1/module3-tp3-figer/portage-modele-horaire.md).
  - **AutoTest** : écrire les premiers tests du service d'agents, en partant d'un défaut constaté.

  Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## Avant de commencer : installer le plugin code-simplifier

Dans un terminal (la première ligne n'est utile que si vous ne l'avez pas fait au TP 2) :

```bash
claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install code-simplifier@claude-plugins-official --scope user
```

Constaté le 8 décembre : sans la première commande, le plugin est introuvable. Avec `--scope project` au lieu de `--scope user`, il n'a pas été chargé.

Puis lancez `claude` depuis `helpdesk/`.

## Étape 1 · Déboguer (7 min)

**1.a Les deux tests rouges.** Lancez `npm test` dans un terminal, copiez la sortie, puis demandez à Claude :

```text
Voici la sortie de npm test : [coller]. Explique la cause du premier échec, avec le fichier et la ligne.
Ne corrige pas encore.
```

Lisez la cause. Si elle vous convainc, demandez la correction, puis relancez `npm test`.

**1.b Le bug caché.** Il est dans `src/services/priorite.ts`. Demandez :

```text
Dans src/services/priorite.ts, que renvoie prioriteEffective pour un ticket critique en retard ?
Écris d'abord le test qui le montre. Lance-le : il doit échouer. Corrige ensuite.
```

**Vous devez voir** : un nouveau test, rouge d'abord, puis vert après la correction.

## Étape 2 · Tester (3 min)

Dans Claude :

```text
/verify GET /tickets?page=2&parPage=10 doit renvoyer les tickets 11 à 20
```

**Vous devez voir** : Claude lance le serveur, interroge l'API et rend un verdict. Si vous avez corrigé la pagination à l'étape 1 : RÉUSSI, la page 2 renvoie les tickets 470 à 479. Sans cette correction : ÉCHEC, elle renvoie les tickets 480 à 483.

## Étape 3 · Refactoriser (7 min)

Lancez `npm test` et notez le nombre de tests verts. Puis, au choix :

- l'outil intégré : `/simplify src/services/penalite.ts`
- le plugin : « Utilise l'agent code-simplifier sur src/services/penalite.ts »

Relancez `npm test`.

**Vous devez voir** : le même nombre de tests verts qu'avant.

## Étape 4 · Faire relire (3 min)

```text
/code-review
```

**Vous devez voir** : des remarques sur vos changements, classées Important, Pre-existing (déjà là avant vous) ou Nit (détail). Décidez lesquelles vous traitez.

## C'est réussi quand

- Les deux tests rouges et le bug caché sont corrigés, avec un nouveau test pour le bug caché.
- `penalite.ts` est refactorisé, et les mêmes tests passent avant et après.
- Vous savez dire ce que chaque outil vous a apporté.

## Ce que les outils ont fait sur HelpDesk (8 décembre)

| Outil | Ce qu'il a fait |
|---|---|
| `/verify` | Lancé le serveur, interrogé l'API, verdict ÉCHEC (avant la correction de l'étape 1) : la page 2 renvoie 480 à 483 |
| `/simplify` | `penalite.ts` en un tableau de barèmes, comportement comparé sur 20 000 cas |
| agent code-simplifier | La même refactorisation, mêmes 18 tests verts avant et après |
| `/batch` | Sur une petite tâche (des JSDoc), a fait le travail lui-même, sans sous-agents |

`/batch` sert aux gros changements, répartis sur 5 à 30 sous-agents : pas dans ce TP.

## Exemple

`exemple/corrections.patch` : les trois corrections et le nouveau test. Pour l'appliquer sur un dépôt propre, depuis la racine du dépôt : `git apply jour1/tp3-debug-refacto/exemple/corrections.patch`.

## Sur votre projet

- Pas de test ? Le premier livrable est le test, pas le correctif. Commencez par les fonctions pures : un calcul, une conversion, un découpage de texte.
- Pour du code ancien à réécrire : un fichier de cas (entrée, sortie de l'ancien code) fige le comportement. Il servira de référence à la réécriture.
- Code en Windows-1252 (beaucoup de Delphi) : Claude Code le lit sans ses accents et le casserait en l'écrivant. Faites-lui lire une copie convertie en UTF-8, et ne lui faites jamais écrire l'original.
- Pour un incident : donnez les journaux à Claude dans un fichier, pas un copier-coller de 2 000 lignes, et demandez une chronologie avant une cause.
