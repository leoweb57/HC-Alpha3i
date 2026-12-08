# TP 1 · Remettre d'aplomb le contexte de HelpDesk (25 min)

## But

Un `CLAUDE.md` plus court, et juste : chaque ligne est vraie, sert à chaque session, et ne dit rien que Claude trouverait seul dans le code. Moins de lignes, c'est moins de contexte payé à chaque message, et des consignes mieux suivies.

## Point de départ

- **Vous avez déjà un projet avec un `CLAUDE.md`** : faites le TP dessus, dans votre projet. C'est le cas le plus utile.
- **Sinon** : `helpdesk/CLAUDE.md`, 130 lignes, en partie périmées. Il parle de Jest, de MySQL, de React et de commandes qui n'existent plus.

## À faire

1. **Mesurer.** Lancez `claude` à la racine du projet, puis `/context all`. Ne lisez que la section **Memory files** : les `CLAUDE.md`, les règles et la mémoire chargés, avec le poids de chacun. Vos serveurs MCP et vos skills s'affichent aussi : ignorez-les pour ce TP.
2. **Trier.** Passez chaque ligne au tableau ci-dessous. Notez ce qui est faux, inutile, ou à déplacer.
3. **Découper.** Réécrivez un `CLAUDE.md` court. Sortez ce qui ne concerne qu'une partie du code (les tests, le SQL…) dans `.claude/rules/`, avec un en-tête `paths`.
4. **Vérifier.** Relancez `/context all` : comparez le poids avant et après.
5. **Piloter**, s'il reste du temps. Demandez une petite modification (un message d'erreur, par exemple). Lancez les tests avec `! npm test`, regardez `/diff`, annulez avec `/rewind`. Essayez `/btw` et `/effort`.

### L'audit automatique : à lancer tôt

`/doctor prompt-audit` relit vos consignes et signale les lignes périmées, les contradictions et les fichiers cités qui n'existent plus. Il vérifie chaque affirmation dans le code : comptez une dizaine de minutes. Lancez-le dès le début, limité au fichier, et lisez son rapport à l'étape 2 :

```text
/doctor prompt-audit CLAUDE.md
```

## C'est réussi quand

- `CLAUDE.md` est plus court et ne contient plus rien de faux (sur HelpDesk : moins de 60 lignes).
- Vous savez ce que pesaient vos fichiers de consignes avant, et ce qu'ils pèsent après.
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
