# TP 1 · Remettre d'aplomb le contexte de HelpDesk (25 min)

## Point de départ

Votre propre projet, s'il a un `CLAUDE.md`. Sinon `helpdesk/CLAUDE.md` : 130 lignes, en partie périmées.

## À faire

1. **Mesurer.** `/context all`, section **Memory files** : les `CLAUDE.md`, les règles et la mémoire chargés, et ce qu'ils pèsent. Ignorez les MCP et les skills.
2. **Auditer.** `/doctor prompt-audit CLAUDE.md` : il n'analyse que ce fichier. Une dizaine de minutes : lancez-le tôt.
3. **Optimiser.** À partir des retours de l'audit, avec ce qu'on a vu : règles avec `paths`, import `@`, `CLAUDE.local.md`…
4. **Vérifier.** `/context all` à nouveau : le poids avant et après.
5. **Piloter**, s'il reste du temps : une petite modification, `! npm test`, `/diff`, `/rewind`, `/btw`, `/effort`.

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
