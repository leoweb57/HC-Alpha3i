# TP 1 · Optimiser nos instructions : CLAUDE.md, memory files et règles (25 min)

## Point de départ

Votre propre projet, s'il a un `CLAUDE.md`. Sinon `helpdesk/CLAUDE.md` : 130 lignes, en partie périmées.

Pour AutoTest, un exemple de `CLAUDE.md` et deux règles : [`alpha3i/jour1/module1-tp1-contexte/autotest/`](../../alpha3i/jour1/module1-tp1-contexte/autotest/).

## À faire

1. **Mesurer.** `/context all`, section **Memory files** : ce que pèsent le `CLAUDE.md`, les règles chargées et la mémoire. Ignorez les MCP et les skills.
2. **Auditer.** `/doctor prompt-audit` propose ce qu'il faut supprimer, corriger ou mettre en place. Une dizaine de minutes : lancez-le tôt.
   - `/doctor prompt-audit CLAUDE.md` : le seul `CLAUDE.md`, plus rapide ;
   - `/doctor prompt-audit`, sans argument : toutes les instructions, règles comprises, si vous avez le temps.
3. **Optimiser.** Appliquez ses propositions avec ce qu'on a vu dans la formation :
   - pas ce que Claude lit seul dans le code, ni les évidences ;
   - les consignes propres à certains fichiers dans des règles, avec `paths` ;
   - les documents longs importés avec `@chemin`, ou simplement cités ;
   - vos préférences personnelles dans `CLAUDE.local.md`.
4. **Vérifier.** `/context all` : le poids a-t-il baissé ? Relancez l'audit : reste-t-il des remarques ?

## C'est réussi quand

- `CLAUDE.md` est plus court et ne contient plus rien de faux (sur HelpDesk : moins de 60 lignes).
- Vous savez ce que pesaient vos fichiers de consignes avant, et ce qu'ils pèsent après.
- `/context all` montre que la règle de tests ne se charge qu'après l'ouverture d'un fichier de `tests/`.

## Pour trancher sur une ligne

| La ligne… | Décision |
|---|---|
| est fausse ou périmée | supprimer |
| répète ce que le linter ou le formateur impose | supprimer |
| est une évidence (« écris du code propre ») | supprimer |
| se lit dans le code (l'arborescence) | supprimer |
| ne sert que pour certains fichiers | une règle, avec `paths` |
| doit être vraie à chaque session | garder, en une ligne |

## Exemple

`exemple/` contient un résultat possible : un `CLAUDE.md` de 30 lignes et trois règles. C'est un exemple, pas un corrigé : le vôtre peut être différent et meilleur.

## Sur votre projet

- Partez de ce que Claude ne peut pas deviner : les commandes, ce qui est interdit, les pièges connus.
- Une règle par technologie ou par dossier : `front/angular.md` avec `paths: ["src/app/**"]`, `legacy/delphi.md` avec `paths: ["**/*.pas"]`.
- Faites relire le fichier par un collègue : une ligne que personne ne défend sort.
