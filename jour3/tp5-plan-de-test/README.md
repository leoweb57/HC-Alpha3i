# Jour 3 · TP 5 · Le plan de test en artefact (15 min)

## Ce que vous allez faire

Faire écrire le plan de test du ticket 482 sous forme d'artefact : une page que votre voisin ouvre et commente sans terminal. Puis le mettre à jour à partir de ses commentaires.

Deux parcours. Choisissez-en un : les étapes ne sont pas les mêmes.

| | Parcours A · Sur HelpDesk | Parcours B · Sur votre projet |
|---|---|---|
| Vous partez de | Le ticket 482, passé par le pipeline | Le ticket #5589 et son cahier des charges |
| Vous produisez | Le plan de test, en artefact | Le plan de test de la recette, CA1 à CA12 |
| Vous repartez avec | Un plan commenté par votre voisin | Un plan commenté par la personne qui fait la recette |

## Parcours A · Sur HelpDesk

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Générer (5 min) | Une demande, à partir des fichiers du pipeline | Un artefact : une case par cas de test |
| 2. Partager (5 min) | Vous envoyez le lien à votre voisin | Il commente deux cas qui manquent |
| 3. Mettre à jour (5 min) | Claude lit les commentaires et complète | Le plan est à jour |

### Avant de commencer

Le ticket 482 est passé par le pipeline du TP 2. Dans `helpdesk-jours2-3/`, sur la branche `pipeline-482` :

```bash
git switch pipeline-482
ls docs/pipeline/482/
```

**Vous devez voir** : `SPEC.md`, `rapport-tests.md`, `revue.md`.

Les artefacts demandent une connexion par `/login` avec un compte claude.ai, pas par une clé API. Vérifiez qu'aucune `ANTHROPIC_API_KEY` n'est définie dans ce terminal (TP 3 et 4).

Pas d'artefact chez vous ? Faites le même plan en Markdown : voir l'exemple, plus bas.

### Étape 1 · Générer (5 min)

Dans Claude :

```text
Fais un artefact : le plan de test du ticket 482. Une case par cas de test, depuis
docs/pipeline/482/SPEC.md et docs/pipeline/482/revue.md. Coche ce que les tests automatiques
couvrent, et cite le test. Mets à part les cas à vérifier à la main.
```

**Vous devez voir** : un lien vers l'artefact. La page montre une case par critère (CA1 à CA7), cochée quand un test le couvre, avec le nom du test. Les cas à vérifier à la main sont à part, et le point « À CONFIRMER » de la spec aussi.

### Étape 2 · Partager (5 min)

Envoyez le lien à votre voisin. Il ouvre la page dans son navigateur, sans terminal, et commente deux cas qui manquent. Par exemple : un ticket clos depuis exactement 7 jours, ou un agent supprimé.

### Étape 3 · Mettre à jour (5 min)

Dans Claude :

```text
Lis les commentaires de l'artefact, complète le plan, coche ce qui est couvert.
```

**Vous devez voir** : les deux cas ajoutés. Cochés s'ils sont couverts, sinon dans les cas à vérifier ou à tester.

### C'est réussi quand

Le plan de test est à jour, lu et commenté par quelqu'un qui n'a pas ouvert le terminal.

### Exemple

`exemple/plan-de-test-482.md` : le même plan, en Markdown, à coller dans la merge request. Si les artefacts ne sont pas disponibles, demandez ce format : « Écris le plan de test dans docs/pipeline/482/plan-de-test.md », avec la même suite de demande.

## Parcours B · Sur votre projet

Le plan de test du ticket #5589, pour la recette. Le cahier des charges doit être dans le dépôt.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Générer (5 min) | La demande ci-dessous | Une case par critère, de CA1 à CA12 |
| 2. Partager (5 min) | La personne qui fait la recette commente | Elle ajoute les cas qui manquent |
| 3. Mettre à jour (5 min) | Claude relit les commentaires et complète | Les huit points ouverts restent à part |

```text
Fais un artefact : le plan de test du ticket 5589. Une case par critère d'acceptation, de CA1 à CA12,
en reprenant le « étant donné, quand, alors » du cahier des charges. Coche ce que les tests
automatiques couvrent, et cite le test. Mets dans une section « À trancher » les huit points ouverts :
n'écris aucun cas de test pour une règle qui n'est pas décidée.
```

Sans artefact (connexion par clé API, ou fonction désactivée) : le même plan en Markdown, dans la merge request.

### C'est réussi quand

- Le plan couvre CA1 à CA12, et les points ouverts sont dans « À trancher », sans cas de test inventé.
- La personne qui fait la recette l'a commenté sans ouvrir le terminal.
