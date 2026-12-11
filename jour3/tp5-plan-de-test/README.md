# Jour 3 · TP 5 · Le plan de test en artefact (15 min)

## Ce que vous allez faire

Faire écrire le plan de test du ticket 482 sous forme d'artefact : une page qui dit comment préparer l'environnement, liste les scénarios et propose un petit formulaire par scénario. Votre voisin la remplit sans terminal. Puis Claude reprend ses résultats.

Deux parcours. Choisissez-en un : les étapes ne sont pas les mêmes.

| | Parcours A · Sur HelpDesk | Parcours B · Sur votre projet |
|---|---|---|
| Vous partez de | Le ticket 482, passé par le pipeline | Le ticket #5589 et son cahier des charges |
| Vous produisez | Le plan de test, en artefact | Le plan de test de la recette, CA1 à CA12 |
| Vous repartez avec | Un plan rempli par votre voisin | Un plan rempli par la personne qui fait la recette |

## Parcours A · Sur HelpDesk

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Générer (5 min) | Une demande, à partir des fichiers du pipeline | L'environnement, les scénarios, un formulaire par scénario |
| 2. Tester (5 min) | Vous partagez le lien, votre voisin joue deux scénarios | Ses résultats et ses commentaires sont enregistrés |
| 3. Reprendre (5 min) | Claude relit les résultats et complète le plan | Les échecs deviennent des points à corriger |

### Avant de commencer

Le ticket 482 est passé par le pipeline du TP 2. Dans `helpdesk-jours2-3/`, sur la branche `pipeline-482` :

```bash
git switch pipeline-482
ls docs/pipeline/482/
```

**Vous devez voir** : `SPEC.md`, `rapport-tests.md`, `revue.md`.

Les artefacts demandent une connexion par `/login` avec un compte claude.ai, pas par une clé API. Vérifiez qu'aucune `ANTHROPIC_API_KEY` n'est définie dans ce terminal (TP 4).

Pas d'artefact chez vous ? Faites le même plan en Markdown : voir l'exemple, plus bas.

### Étape 1 · Générer (5 min)

Dans Claude :

```text
Fais un artefact : le plan de test du ticket 482, depuis docs/pipeline/482/SPEC.md et
docs/pipeline/482/rapport-tests.md. En haut, comment préparer l'environnement de test.
Puis un scénario par critère, avec les étapes à jouer. Pour chaque scénario, un petit
formulaire : passé ou échoué, et un commentaire. En bas, un bouton « Test terminé ».
Les saisies sont enregistrées dans la page et partagées entre ceux qui l'ouvrent.
```

**Vous devez voir** : un lien vers l'artefact. La page montre l'environnement à préparer, un scénario par critère (CA1 à CA7) avec son formulaire, et le bouton « Test terminé ».

### Étape 2 · Tester (5 min)

Partagez la page depuis le bouton **Share** de son en-tête, puis envoyez le lien à votre voisin. Il l'ouvre dans son navigateur, sans terminal, joue deux scénarios sur HelpDesk et remplit leurs formulaires. Il peut aussi commenter un cas qui manque, par exemple un ticket clos depuis exactement 7 jours.

### Étape 3 · Reprendre (5 min)

Dans Claude, avec l'adresse de l'artefact :

```text
Relis les résultats et les commentaires saisis dans l'artefact. Liste les scénarios échoués
avec leur commentaire, ajoute les cas proposés, et republie le plan.
```

**Vous devez voir** : les scénarios échoués, avec le commentaire de votre voisin, et les cas ajoutés.

Cette étape n'a pas été essayée depuis le terminal. Si Claude ne lit pas les saisies, demandez dans la page un bouton « Copier les résultats » et collez le texte dans Claude.

### C'est réussi quand

Le plan de test a été rempli par quelqu'un qui n'a pas ouvert le terminal, et Claude a repris ses résultats.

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
