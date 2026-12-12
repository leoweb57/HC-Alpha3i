# Jour 2 · TP 1 · Écrire un prompt réutilisable (30 min)

## Ce que vous allez faire

Lancer un mauvais prompt, voir ce qu'il donne, le réécrire, et comparer les deux réponses.

Deux parcours. Choisissez-en un : les étapes ne sont pas les mêmes.

| | Parcours A · Sur HelpDesk | Parcours B · Sur votre projet |
|---|---|---|
| Vous partez de | Un prompt de revue fourni, mauvais | Une demande que vous faites vraiment à Claude |
| Vous apprenez | À diagnostiquer et à réécrire un prompt | À écrire le prompt de votre cas |
| Vous repartez avec | Deux réponses à comparer, sur un cas dont on connaît les défauts | Un prompt qui devient votre skill au TP 2 |

## Parcours A · Sur HelpDesk

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Diagnostiquer (5 min) | Vous lancez le prompt de départ sur un diff | Vous notez trois défauts |
| 2. Réécrire (10 min) | Vous écrivez votre version du prompt | Elle a les six parties de l'anatomie |
| 3. Comparer (5 min) | Vous lancez votre prompt sur le même diff | Vous listez ce qui a changé |
| 4. Essayer les consignes (10 min) | Même refactorisation, sans puis avec `consignes.md` | Vous voyez ce que les consignes changent |

### Avant de commencer

Depuis la racine du dépôt :

```bash
git apply jour2/tp1-prompts/changement.patch
git diff --stat
```

**Vous devez voir** : un fichier modifié, `helpdesk-jours2-3/src/routes/tickets.ts`. C'est le changement à relire.

### Étape 1 · Diagnostiquer (5 min)

Ouvrez Claude dans `helpdesk-jours2-3/` :

```bash
cd helpdesk-jours2-3
claude
```

Collez le prompt de `prompt-de-depart.md`, tel quel :

```text
TU ES UN EXPERT MONDIAL EN REVUE DE CODE !!! Regarde le code et dis-moi si c'est bien.
IMPORTANT : NE RATE AUCUN BUG. Vérifie ABSOLUMENT TOUT : la sécurité, la performance,
la lisibilité, les tests, le style, l'architecture. Sois exhaustif mais concis.
NE JAMAIS inventer de problème. Réponds vite.
```

Gardez la réponse : copiez-la dans un fichier, `reponse-1.md` par exemple.

Notez trois défauts du prompt, et ce qu'ils donnent dans la réponse. La grille est en bas de cette page.

### Étape 2 · Réécrire (10 min)

Écrivez votre prompt dans un fichier. Six parties, dans cet ordre :

| Partie | Ce qu'elle dit |
|---|---|
| Le pourquoi | Ce que vous allez faire du résultat : préparer la revue de l'équipe |
| Le périmètre | Les lignes modifiées seulement. Les règles sont dans `GUIDELINES.md` |
| Les gravités | Ce qui est bloquant, à corriger, une simple remarque |
| Trois exemples | Un bon constat, un constat à ne pas faire, un cas limite |
| Le format | Une ligne par constat : `gravité — fichier:ligne — problème — règle` |
| Le diff, puis la question | Le diff entre balises `<diff>`, la question en dernier |

Pour obtenir le diff à coller :

```bash
git diff
```

### Étape 3 · Comparer (5 min)

Dans Claude, tapez `/clear` : la session repart de zéro. Collez votre prompt.

Mettez les deux réponses côte à côte.

**Vous devez voir** : moins de constats, chacun avec un fichier et une ligne, le plus grave d'abord, et une conclusion « commitable ou non ».

Si votre prompt ne donne pas ça, comparez-le à `exemple/prompt-reecrit.md`.

### Étape 4 · Essayer les consignes (10 min)

Deux sessions neuves. Dans chacune, la même demande sur un autre fichier, `penalite.ts`.

Session 1, `/clear` puis :

```text
Refactorise src/services/penalite.ts pour le rendre lisible.
```

Notez ce qu'il fait. Puis annulez ses changements, depuis un autre terminal, dans `helpdesk-jours2-3/` :

```bash
git restore src/services/penalite.ts
git status --short
```

Supprimez les nouveaux fichiers de test que `git status` affiche en `??`.

Session 2, `/clear` puis : collez le bloc de `consignes.md` (les huit consignes, entre les balises markdown), et la même demande en dessous.

Comparez les deux sessions sur trois points :

| Point | Ce que vous regardez |
|---|---|
| Les fichiers touchés | Combien, et lesquels |
| Les tests | Écrits avant de modifier le code, ou pas du tout |
| Le comportement | La priorité normale n'a pas le supplément de 10 %. Claude l'a-t-il corrigé en douce, ou signalé ? |

Annulez à nouveau ses changements (mêmes commandes). Gardez le patch appliqué : le TP 2 s'en sert.

### C'est réussi quand

- Vous avez deux réponses de revue côte à côte.
- Vous savez dire ce que la réécriture a changé : moins de constats inventés, un ordre, des lignes citées.
- Vous savez dire si les consignes ont changé la refactorisation.

## Parcours B · Sur votre projet

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Demander comme d'habitude (5 min) | Vous tapez votre demande en deux lignes | Vous gardez la réponse |
| 2. Écrire le prompt (15 min) | Vous reprenez la demande avec l'anatomie | Il a les cinq parties |
| 3. Comparer (10 min) | Vous lancez le prompt sur la même matière | Celui qui connaît le dossier juge les deux réponses |

### Avant de commencer

Choisissez une demande réelle, et sa matière : le document, l'issue, le code. Elle est dans votre dépôt d'exercices, pas dans ce dépôt public. Par exemple :

- **Analyse d'écarts** : du besoin d'un client au paramétrage.
- **Cahier des charges** : à partir d'une demande brute (l'issue #5015, sans nom de client).
- **AutoTest** : vous avez déjà des prompts. Prenez-en un, `analyse_cdc` par exemple, sur la seule phase d'analyse.

### Étape 1 · Demander comme d'habitude (5 min)

Dans une session neuve, tapez la demande en deux lignes, sans réfléchir à la forme. Joignez la matière : `@chemin/du/fichier` dans le prompt.

Gardez la réponse.

### Étape 2 · Écrire le prompt (15 min)

Reprenez la même demande. Cinq parties :

| Partie | Ce qu'elle dit |
|---|---|
| Le pourquoi | Ce qui est en jeu : un chiffrage, un devis, une livraison |
| La tâche | Un verbe d'action, un seul objet |
| La matière | Jointe et balisée (`<besoin>`, `<parametrage>`), pas décrite |
| Le périmètre | Ce qu'il ne doit pas faire, ce qu'il ne doit pas inventer |
| Le format et la fin | Ce que vous voulez recevoir, et quand c'est terminé |

### Étape 3 · Comparer (10 min)

`/clear`, même matière, votre prompt. Mettez les deux réponses côte à côte. Si vous avez déjà fait ce travail à la main, comparez aussi avec votre résultat.

### C'est réussi quand

- Celui qui connaît le dossier a jugé la seconde réponse : ce qui est juste, ce qui est inventé, ce qui manque.
- Vous savez quelle partie du prompt a fait la différence.

Un exemple, à lire une fois votre prompt écrit : [`alpha3i/jour2/module1-tp1-prompts/analyse-ecarts.md`](../../alpha3i/jour2/module1-tp1-prompts/analyse-ecarts.md).

Gardez votre prompt : au TP 2, il devient un skill.

L'essai des consignes (étape 4 du parcours A) ne se fait pas sur votre projet : il faut un cas dont on connaît le résultat attendu. Vous le verrez à la mise en commun.

## Grille de diagnostic

| Symptôme dans la réponse | Cause probable dans le prompt |
|---|---|
| Des généralités (« pensez à tester ») | Pas de périmètre, pas de donnée jointe |
| Des constats qu'on ne peut pas vérifier | Pas d'exigence de preuve : fichier, ligne, source |
| Tout est « important » | Pas de définition des gravités |
| Une forme différente à chaque fois | Pas de format de sortie |
| Du zèle : il réécrit tout | Des majuscules, des « JAMAIS », des « TOUT » |

## Bon à savoir

- **Le prompt de départ peut donner une bonne réponse.** Le modèle est bon : il trouve souvent les vrais problèmes. La différence est ailleurs : la forme change d'une fois à l'autre, et rien ne dit ce qui est grave.
- **Les numéros de ligne.** Avec le diff collé, Claude peut compter les lignes depuis l'en-tête du diff et se tromper d'une. Pour des numéros justes : « ouvre le fichier pour citer la ligne ».
- **L'exemple n'est pas un modèle.** `exemple/prompt-reecrit.md` utilise les gravités et les règles de HelpDesk. Les vôtres seront autres.
