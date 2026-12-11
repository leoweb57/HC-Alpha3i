# Slide 70 · Une vérification longue, en arrière-plan

Module 6 · Aller plus loin avec les hooks. Une suite de tests de plusieurs
minutes ne peut pas bloquer chaque modification. Avec `"asyncRewake": true`,
le hook tourne en arrière-plan, et ne réveille Claude que s'il trouve un
problème.

## Les trois façons de lancer un hook `command`

| Réglage | Claude attend ? | Le hook peut-il bloquer ? |
|---|---|---|
| (rien) | Oui | Oui (code 2) |
| `"async": true` | Non | Non : le résultat est perdu pour Claude |
| `"asyncRewake": true` | Non | Il ne bloque pas l'action, mais un code 2 réveille Claude avec stderr |

Le `timeout` reste appliqué, y compris en arrière-plan.

## Ce que fait le script

1. Un verrou évite deux suites en parallèle quand Claude enchaîne les modifications.
2. Les tests tournent.
3. Rouges : les 20 dernières lignes vont à Claude, code 2.

Ajoutez `.claude/.tests-longs.verrou` à votre `.gitignore`.

## À essayer

Dans `helpdesk/`, cassez un test à la main, puis demandez une petite
modification : Claude finit, puis revient de lui-même sur le test rouge.

Source : [Hooks reference](https://code.claude.com/docs/en/hooks).
