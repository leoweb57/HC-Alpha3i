---
name: portage
description: Porte une unité de code ancien (Delphi, WinDev) vers NestJS en six étapes, avec la comparaison de l'ancien et du nouveau comme preuve. À lancer à la main.
argument-hint: "<unité à porter> [étape]"
disable-model-invocation: true
---

# Porter $0

À confronter à la skill de portage que vous rapportez d'Angers : celle-ci n'est qu'un point de comparaison.

Règle de fond : tu reproduis le comportement de l'ancien code, y compris ce qui ressemble à un bug. Tu le signales, tu ne le corriges pas.
Tu ne lis pas `resultat-a-la-main/` et tu ne modifies ni les références, ni les sources de l'ancien code.

Fais une étape à la fois. À la fin de chaque étape, écris ce que tu as produit et arrête-toi : j'enchaîne moi-même.
Étape demandée : « $1 » (vide : la première étape qui n'a pas encore son fichier).

1. **Expliquer.** Le trajet de chaque point d'entrée, avec les fichiers et les lignes. Fichier : `portage/explication.md`.
2. **Règles.** Les règles numérotées, chacune avec sa source. Une section « Comportements discutables », une section « Non vérifié ». Fichier : `portage/regles.md`.
3. **Tests qui figent.** Un test par règle, sans base. Les valeurs attendues viennent de l'ancien code. Ils échouent tant que le nouveau code n'existe pas.
4. **Réécriture.** Le code NestJS, selon les règles de l'équipe (français, accès base par `bdd-standard`, règle sur plusieurs tables dans `fonctionnalite/`, appel du Delphi dans un service externe).
5. **Comparaison.** Joue les cas du jeu d'essai, lance le script de comparaison, affiche sa sortie telle quelle. Un écart : explique-le avant de corriger.
6. **Rapport.** Les règles couvertes, les écarts décidés, ce que tu as supposé, le temps passé.
