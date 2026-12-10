# Jour 3 · TP 5 · Le plan de test en artefact (15 min)

## Ce que vous allez faire

Faire écrire le plan de test du ticket 482 sous forme d'artefact : une page que votre voisin ouvre et commente sans terminal. Puis le mettre à jour à partir de ses commentaires.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Générer (5 min) | Une demande, à partir des fichiers du pipeline | Un artefact : une case par cas de test |
| 2. Partager (5 min) | Vous envoyez le lien à votre voisin | Il commente deux cas qui manquent |
| 3. Mettre à jour (5 min) | Claude lit les commentaires et complète | Le plan est à jour |

## Avant de commencer

Le ticket 482 est passé par le pipeline du TP 2. Dans `helpdesk-jours2-3/`, sur la branche `pipeline-482` :

```bash
git switch pipeline-482
ls docs/pipeline/482/
```

**Vous devez voir** : `SPEC.md`, `rapport-tests.md`, `revue.md`.

Les artefacts demandent une connexion par `/login` avec un compte claude.ai, pas par une clé API. Vérifiez qu'aucune `ANTHROPIC_API_KEY` n'est définie dans ce terminal (TP 3 et 4).

Pas d'artefact chez vous ? Faites le même plan en Markdown : voir l'exemple, plus bas.

## Étape 1 · Générer (5 min)

Dans Claude :

```text
Fais un artefact : le plan de test du ticket 482. Une case par cas de test, depuis
docs/pipeline/482/SPEC.md et docs/pipeline/482/revue.md. Coche ce que les tests automatiques
couvrent, et cite le test. Mets à part les cas à vérifier à la main.
```

**Vous devez voir** : un lien vers l'artefact. La page montre une case par critère (CA1 à CA7), cochée quand un test le couvre, avec le nom du test. Les cas à vérifier à la main sont à part, et le point « À CONFIRMER » de la spec aussi.

## Étape 2 · Partager (5 min)

Envoyez le lien à votre voisin. Il ouvre la page dans son navigateur, sans terminal, et commente deux cas qui manquent. Par exemple : un ticket clos depuis exactement 7 jours, ou un agent supprimé.

## Étape 3 · Mettre à jour (5 min)

Dans Claude :

```text
Lis les commentaires de l'artefact, complète le plan, coche ce qui est couvert.
```

**Vous devez voir** : les deux cas ajoutés. Cochés s'ils sont couverts, sinon dans les cas à vérifier ou à tester.

## C'est réussi quand

Le plan de test est à jour, lu et commenté par quelqu'un qui n'a pas ouvert le terminal.

## Exemple

`exemple/plan-de-test-482.md` : le même plan, en Markdown, à coller dans la merge request. Si les artefacts ne sont pas disponibles, demandez ce format : « Écris le plan de test dans docs/pipeline/482/plan-de-test.md », avec la même suite de demande.

## Sur votre projet

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- **Le ticket #5589** : son plan de test, en artefact ou en Markdown. Le guide : [`alpha3i/jour3/module4-tp5-plan-de-test/ticket-5589-plan-de-test.md`](../../alpha3i/jour3/module4-tp5-plan-de-test/ticket-5589-plan-de-test.md).
- Un ticket dont les critères d'acceptation sont écrits « étant donné, quand, alors » donne un plan presque tout seul : une case par critère.
- Les points ouverts du ticket vont dans une section « à trancher » : pas de cas de test inventé pour une règle qui n'est pas décidée.
- Pour la recette : séparez ce que les tests automatiques couvrent de ce qu'une personne doit vérifier à l'écran.
