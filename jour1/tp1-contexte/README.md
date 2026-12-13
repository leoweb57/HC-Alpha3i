# Jour 1 · TP 1 · Optimiser nos instructions : CLAUDE.md, memory files et règles (25 min)

## Ce que vous allez faire

Le `CLAUDE.md` est lu à chaque session : chaque ligne inutile coûte de l'attention à Claude. Vous allez le mesurer, le faire auditer, puis le réduire.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Mesurer (3 min) | `/context all` | Ce que pèsent vos fichiers de consignes |
| 2. Auditer (10 min) | `/doctor prompt-audit` | La liste de ce qu'il faut supprimer ou corriger |
| 3. Alléger (10 min) | Vous réécrivez le `CLAUDE.md` et créez des règles | Plus court, plus rien de faux, les règles de tests et de SQL sorties |
| 4. Vérifier (2 min) | `/context all` à nouveau | Le poids a baissé |

## Point de départ : au choix

- **Sur HelpDesk** : `helpdesk/CLAUDE.md`, 130 lignes, en partie fausses ou inutiles.
- **Sur votre projet** : votre propre `CLAUDE.md`. Pour AutoTest, un exemple de `CLAUDE.md` et deux règles : [`alpha3i/jour1/module1-tp1-contexte/autotest/`](../../alpha3i/jour1/module1-tp1-contexte/autotest/).

Lancez `claude` depuis le dossier du projet (`helpdesk/` pour HelpDesk).

## Étape 1 · Mesurer (3 min)

Dans Claude, tapez :

```text
/context all
```

**Regardez la section Memory files.** Notez ce que pèsent le `CLAUDE.md`, les règles et la mémoire. Ignorez le reste (MCP, skills).

## Étape 2 · Auditer (10 min)

L'audit prend de une à dix minutes selon le modèle (une minute en Sonnet, mesuré le 12 décembre) : lancez-le tout de suite.

```text
/doctor prompt-audit CLAUDE.md
```

Cette forme n'audite que le `CLAUDE.md` : c'est la plus rapide. Sans argument, `/doctor prompt-audit` audite toutes les instructions, règles comprises.

**Vous devez voir** : une liste de propositions, ligne par ligne : supprimer, corriger, déplacer.

## Étape 3 · Alléger (10 min)

Appliquez les propositions, en tranchant chaque ligne avec ce tableau :

| La ligne… | Ce que vous en faites |
|---|---|
| est fausse ou périmée | Supprimer |
| répète ce que le linter ou le formateur impose | Supprimer |
| est une évidence (« écris du code propre ») | Supprimer |
| se lit dans le code (l'arborescence) | Supprimer |
| ne sert que pour certains fichiers | La déplacer dans une règle, avec `paths` |
| doit être vraie à chaque session | La garder, en une ligne |

**Une règle** est un fichier dans `.claude/rules/`, chargé seulement quand Claude ouvre les fichiers concernés. Exemple pour les tests :

```markdown
---
paths:
  - "tests/**/*.ts"
---

# Tests

- Un test ne dépend pas de l'heure courante : il passe `maintenant` en argument.
```

Vos préférences personnelles vont dans `CLAUDE.local.md`, qui n'est pas commité.

## Étape 4 · Vérifier (2 min)

`CLAUDE.md` est lu au lancement de la session : une modification n'y entre pas toute seule. Deux façons de le recharger : `/compact` (il relit `CLAUDE.md` depuis le disque), ou quitter Claude (`/exit`) et relancer `claude`. Puis :

```text
/context all
```

**Vous devez voir** : un poids plus bas dans Memory files. La règle de tests n'y apparaît pas tant que Claude n'a pas ouvert un fichier de `tests/`. Demandez-lui d'en lire un, puis relancez `/context all` : elle apparaît.

## C'est réussi quand

- Le `CLAUDE.md` est plus court et ne contient plus rien de faux. Les consignes de tests et de SQL sont dans des règles : c'est vous qui les déplacez, l'audit ne le fait pas forcément. Repère : la documentation vise moins de 200 lignes par `CLAUDE.md` ; le corrigé (`exemple/`) en fait 30.
- Vous savez ce que pesaient vos consignes avant, et ce qu'elles pèsent après.
- La règle de tests ne se charge qu'après l'ouverture d'un fichier de `tests/`.

## Exemple

`exemple/` : un `CLAUDE.md` de 30 lignes et trois règles (`git.md`, `sql.md`, `tests.md`). Un résultat possible, pas un corrigé : le vôtre peut être différent et meilleur.

## Sur votre projet

- Gardez ce que Claude ne peut pas deviner : les commandes, ce qui est interdit, les pièges connus.
- Une règle par technologie ou par dossier : `front/angular.md` avec `paths: ["src/app/**"]`, `legacy/delphi.md` avec `paths: ["**/*.pas"]`.
- Faites relire le fichier par un collègue : une ligne que personne ne défend sort.
