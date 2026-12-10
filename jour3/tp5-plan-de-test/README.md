# Jour 3 · TP 5 · Le plan de test en artefact (15 min)

## Point de départ : au choix

### Sur HelpDesk

Le ticket 482 est passé par le pipeline du TP 2 : `docs/pipeline/482/` contient la spec, le rapport de tests et la revue.

Il faut être connecté par `/login` avec un compte claude.ai (pas par une clé API). Pas d'artefact chez vous ? Faites le même plan en Markdown : voir `exemple/`.

### Sur votre projet

- **Le ticket #5589** : son plan de test, en artefact ou en Markdown. Le guide : [`alpha3i/jour3/module4-tp5-plan-de-test/ticket-5589-plan-de-test.md`](../../alpha3i/jour3/module4-tp5-plan-de-test/ticket-5589-plan-de-test.md).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Générer.**

   ```text
   Fais un artefact : le plan de test du ticket 482. Une case par cas de test, depuis
   docs/pipeline/482/SPEC.md et docs/pipeline/482/revue.md. Coche ce que les tests automatiques
   couvrent, et cite le test. Mets à part les cas à vérifier à la main.
   ```

2. **Partager.** Envoyez le lien à votre voisin. Il commente deux cas qui manquent.
3. **Mettre à jour.** « Lis les commentaires de l'artefact, complète le plan, coche ce qui est couvert. »

## C'est réussi quand

Le plan de test est à jour, lu et commenté par quelqu'un qui n'a pas ouvert le terminal.

## Exemple

`exemple/plan-de-test-482.md` : le même plan, en Markdown, à coller dans la merge request.

## Sur votre projet

- Un ticket dont les critères d'acceptation sont déjà écrits « étant donné, quand, alors » donne un plan presque tout seul : une case par critère.
- Les points ouverts du ticket vont dans une section à part, « à trancher » : pas de cas de test inventé pour une règle qui n'est pas décidée.
- Pour la recette : séparez ce que les tests automatiques couvrent de ce qu'une personne doit vérifier à l'écran.
