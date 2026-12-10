# Jour 2 · TP 1 · Écrire un prompt réutilisable (30 min)

Deux parcours. Choisissez-en un : les étapes ne sont pas les mêmes.

| | Parcours A · Sur HelpDesk | Parcours B · Sur votre projet |
|---|---|---|
| Vous partez de | Un prompt de revue fourni, mauvais | Une demande que vous faites vraiment à Claude |
| Vous apprenez | À diagnostiquer et à réécrire un prompt | À écrire le prompt de votre cas |
| Vous repartez avec | Deux sorties à comparer, sur un cas dont on connaît les défauts | Un prompt qui devient votre skill au TP 2 |

## Point de départ : au choix

### Sur HelpDesk

- `prompt-de-depart.md` : un prompt de revue vague, crié, sans format de sortie.
- `changement.patch` : le changement à relire. Depuis la racine du dépôt : `git apply jour2/tp1-prompts/changement.patch`.

### Sur votre projet

Une demande réelle, et sa matière (le document, l'issue, le code), dans votre dépôt d'exercices. Par exemple :

- **Analyse d'écarts** : du besoin d'un client au paramétrage.
- **Cahier des charges** : à partir d'une demande brute (l'issue #5015, sans nom de client).
- **AutoTest** : vous avez déjà des prompts. Prenez-en un, `analyse_cdc` par exemple.

Votre code et vos documents restent dans votre dépôt d'exercices : ils ne sont pas dans ce dépôt public.

## Parcours A · Sur HelpDesk

1. **Diagnostiquer (5 min).** Lancez le prompt de départ sur le diff, dans une session neuve. Notez trois défauts du prompt, et ce qu'ils donnent dans la réponse. La grille est plus bas.
2. **Réécrire (10 min).** Le pourquoi de la revue, la tâche, le diff balisé, le périmètre, trois exemples variés, le format de sortie. La question à la fin.
3. **Comparer (5 min).** Session neuve (`/clear`), même diff, votre prompt.
4. **Essayer les consignes (10 min).** Demandez la refactorisation de `src/services/penalite.ts`, une fois sans consigne, une fois avec `consignes.md` collé en tête. Deux sessions neuves.

**C'est réussi quand** vous avez deux sorties côte à côte, et la liste de ce que la réécriture a changé : moins de constats inventés, un ordre, des lignes citées.

## Parcours B · Sur votre projet

1. **Taper la demande comme d'habitude (5 min).** En deux lignes, sans réfléchir à la forme, avec la matière jointe. Lancez-la dans une session neuve. Gardez la réponse. Sur AutoTest : lancez le prompt existant, sur la seule phase d'analyse.
2. **Écrire le prompt (15 min).** Reprenez la même demande avec l'anatomie du support :
   - le pourquoi : ce qui est en jeu (un chiffrage, un devis, une livraison) ;
   - la tâche : un verbe d'action, un seul objet ;
   - la matière : jointe et balisée, pas décrite ;
   - le périmètre : ce qu'il ne doit pas faire, ce qu'il ne doit pas inventer ;
   - le format et la fin : ce que vous voulez recevoir, et quand c'est terminé.
3. **Comparer (10 min).** Session neuve, même matière, votre prompt. Mettez les deux réponses côte à côte. Si vous avez déjà fait ce travail à la main, comparez aussi avec votre résultat.

**C'est réussi quand** celui qui connaît le dossier juge la seconde réponse : ce qui est juste, ce qui est inventé, ce qui manque. Et vous savez quelle partie du prompt a fait la différence.

Un exemple, pour comparer avec le vôtre une fois écrit : [`alpha3i/jour2/module1-tp1-prompts/analyse-ecarts.md`](../../alpha3i/jour2/module1-tp1-prompts/analyse-ecarts.md).

L'essai des consignes (étape 4 du parcours A) ne se fait pas sur votre projet : il faut un cas dont on connaît le résultat attendu. Vous le verrez à la mise en commun.

Gardez votre prompt : au TP 2, il devient un skill.

## Grille de diagnostic

| Symptôme dans la réponse | Cause probable dans le prompt |
|---|---|
| Des généralités (« pensez à tester ») | Pas de périmètre, pas de donnée jointe |
| Des constats qu'on ne peut pas vérifier | Pas d'exigence de preuve : fichier, ligne, source |
| Tout est « important » | Pas de définition des gravités |
| Une forme différente à chaque fois | Pas de format de sortie |
| Du zèle : il réécrit tout | Des majuscules, des « JAMAIS », des « TOUT » |

## Exemple

`exemple/prompt-reecrit.md`, pour le parcours A. Un exemple, pas un modèle universel : les gravités et les exemples sont ceux de HelpDesk.
