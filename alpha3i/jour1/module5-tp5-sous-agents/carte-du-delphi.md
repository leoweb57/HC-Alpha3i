# Jour 1 · Module 5 · TP 5 — La carte du Delphi à migrer

Votre idée `carte-migration-delphi`, ramenée à la taille d'un TP : un dossier, des lots, une fiche par unité au même format.

## Le prompt

```text
Dresse la carte des unités Delphi du dossier <dossier>. Ne modifie rien.

1. Liste les fichiers .pas du dossier, avec leur nombre de lignes. Répartis-les en lots de 10.
2. Lance un sous-agent Explore par lot, en parallèle, trois lots à la fois. Donne à chacun la liste
   de ses fichiers et cette consigne, sans rien y ajouter :

   « Pour chaque unité de ta liste, rends une ligne de tableau, et rien d'autre :
   unité | rôle en une phrase | lit la base (oui, non, avec la ligne) | écrit en base (oui, non, avec
   la ligne) | méthodes REST exposées | tests existants | doute éventuel.
   Lis le fichier avant de répondre. Si tu ne sais pas, écris "à vérifier". »

3. Assemble les lignes en un seul tableau, sans les réécrire. Ajoute une colonne « lot ».
4. Propose un ordre de migration : d'abord les unités sans accès à la base et avec des tests.
```

## Ce qu'on mesure

- `/usage` avant et après : le coût par unité.
- Dix fiches tirées au hasard, relues par quelqu'un qui connaît le code : combien sont justes ?
- Le temps de la session principale : elle ne doit garder que les tableaux, pas le contenu des fichiers.

## À savoir

- Les `.pas` en Windows-1252 se lisent sans leurs accents : sans effet sur une fiche, mais ne faites rien écrire.
- Le comptage des lignes et des dépendances est le travail d'un script, pas d'un sous-agent : un chiffre exact, toujours le même.
