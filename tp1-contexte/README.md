# TP 1 · Remettre d'aplomb le contexte de HelpDesk (25 min)

## Point de départ

`helpdesk/CLAUDE.md` : 130 lignes, en partie périmées. Il parle de Jest, de MySQL, de React et de commandes qui n'existent plus.

## À faire

1. **Auditer.** Dans `helpdesk/`, lancez `claude`, puis `/context all` et `/doctor prompt-audit`. Notez ce que pèse le fichier et ce qui est faux.
2. **Découper.** Réécrivez un `CLAUDE.md` court. Sortez les règles de tests et de SQL dans `.claude/rules/`, avec un en-tête `paths`.
3. **Piloter.** Demandez une petite modification (un message d'erreur, par exemple). Lancez les tests avec `! npm test`, regardez `/diff`, annulez avec `/rewind`. Essayez `/btw` et `/effort`.

## C'est réussi quand

- `CLAUDE.md` fait moins de 60 lignes et ne contient plus rien de faux.
- `/context all` montre que la règle de tests ne se charge qu'après l'ouverture d'un fichier de `tests/`.

## Pour trier une ligne de CLAUDE.md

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
