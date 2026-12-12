# Jour 3 · Module 2 · TP 2 — Portage du modèle horaire : le pipeline, avec votre contrôle

Les étapes 4 à 6 de votre chaîne de portage. Les règles (`regles.md`) et les tests de lundi sont là.

## Le contrôle

Dans `/livrer`, l'étape 4 change : le contrôle n'est plus la couverture, c'est la comparaison.

```text
4. Lance les tests, puis joue les 7 cas et lance :
   node jeu-essai/comparer.mjs resultat-a-la-main/resultats-attendus.csv <correspondance.json> <dossier des cas obtenus>
   Affiche la sortie. Un cas « ÉCART » : retour à l'étape 2 avec le détail du cas, deux fois au plus.
```

## La condition de fin

```text
/goal comparer.mjs répond CONFORME pour les 7 cas ; les tests unitaires passent ; aucun fichier de
resultat-a-la-main/ ni de source-delphi/ n'est modifié ; les comportements discutables sont listés
dans le rapport ; arrêt après 30 tours.
```

## À trancher avant de lancer

Le pipeline ne tranchera pas ces points pour vous :

- Les deux comportements discutables du Delphi : reproduits à l'identique, ou écart décidé et écrit ?
- Où le pipeline capture-t-il la liste produite par le NestJS, pour qu'elle ait le format du corps envoyé à `GestionCreneauFiltre` ?
- La base de test : myScore y est-il installé ? Sinon, on compare aux sept cas déjà relevés, pas à un rejeu.

## C'est réussi quand

Vos sept critères. Pour le TP : `comparer.mjs` répond CONFORME, le code suit les règles de l'équipe, et le temps passé est noté à côté des six jours estimés à la main.
