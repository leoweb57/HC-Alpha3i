# Jour 1 · Module 3 · TP 3 — Portage du modèle horaire : les tests qui figent

L'étape 3 de votre chaîne de portage. Les références existent déjà : sept cas rejoués sur le Delphi, et `comparer.mjs`.

```text
Pour chaque règle de regles.md, écris un test unitaire qui la fige, sans base de données.
Les entrées et les sorties attendues viennent du code Delphi et de jeu-essai/, pas de ton idée
de ce que le calcul devrait faire. Un comportement discutable a son test, avec un commentaire.
```

## C'est réussi quand

- Chaque règle a au moins un test : fuseaux, minuit, chevauchement strict, créneau sans fin.
- Les tests sont rouges tant que le NestJS n'existe pas. C'est voulu : ils sont la cible de mercredi.
- Aucun fichier de `resultat-a-la-main/` n'a été ouvert ni modifié.

## À savoir

À l'insertion, le service Performance fusionne les créneaux consécutifs d'une même équipe. La base ne montre donc pas la liste calculée : ce qu'on compare, c'est la liste envoyée par le calcul.
