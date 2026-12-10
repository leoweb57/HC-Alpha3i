# Jour 2 · TP 1 · Réécrire un prompt de revue (30 min)

## Point de départ : au choix

### Sur HelpDesk

- `prompt-de-depart.md` : un prompt de revue vague, crié, sans format de sortie.
- `changement.patch` : le changement à relire. Depuis la racine du dépôt : `git apply jour2/tp1-prompts/changement.patch`.

### Sur votre projet

- **Analyse d'écarts** : réécrivez le prompt qui passe du besoin d'un client au paramétrage. Le guide : [`alpha3i/jour2/module1-tp1-prompts/analyse-ecarts.md`](../../alpha3i/jour2/module1-tp1-prompts/analyse-ecarts.md).
- **Cahier des charges** : le prompt qui part d'une demande (l'issue #5015, sans nom de client).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Diagnostiquer.** Lancez le prompt de départ sur le diff, dans une session neuve. Notez trois défauts du prompt, et ce qu'ils donnent dans la réponse.
2. **Réécrire.** La raison de la revue, le périmètre, trois exemples variés, le format de sortie. La question à la fin.
3. **Comparer.** Session neuve (`/clear`), même diff, votre prompt. Puis demandez la refactorisation de `src/services/penalite.ts`, une fois sans consigne, une fois avec `consignes.md` collé en tête.

## C'est réussi quand

Vous avez deux sorties côte à côte, et la liste de ce que la réécriture a changé : moins de constats inventés, un ordre, des lignes citées.

## Grille de diagnostic

| Symptôme dans la réponse | Cause probable dans le prompt |
|---|---|
| Des généralités (« pensez à tester ») | Pas de périmètre, pas de donnée jointe |
| Des constats qu'on ne peut pas vérifier | Pas d'exigence de preuve : fichier, ligne |
| Tout est « important » | Pas de définition des gravités |
| Une forme différente à chaque fois | Pas de format de sortie |
| Du zèle : il réécrit tout | Des majuscules, des « JAMAIS », des « TOUT » |

## Exemple

`exemple/prompt-reecrit.md`. Un exemple, pas un modèle universel : les gravités et les exemples sont ceux de HelpDesk.

## Sur votre projet

- Gardez la structure (la raison, le périmètre, les exemples, le format, la question à la fin) et remplacez le contenu.
- Les exemples viennent de vos vraies revues : un bon constat, un constat à ne pas faire, un cas limite.
- Un prompt qui sert trois fois mérite de devenir un skill : c'est le TP 2.
