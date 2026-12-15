# Fiche de relevé

Tâche : ticket 481 · Commit de départ : `________`

| Groupe | Modèle | Effort | Advisor | Coût estimé | Durée | Appels au modèle | Tests verts ? | Couverture ≥ 80 % ? | Tests existants intacts ? | Reprises à la main |
|---|---|---|---|---|---|---|---|---|---|---|
| A | Sonnet | moyen | non | | | | | | | |
| B | Sonnet | moyen | Opus | | | | | | | |
| C | Opus | moyen | non | | | | | | | |
| D | Opus | bas | non | | | | | | | |
| E | Haiku | par défaut | non | | | | | | | |

## Où lire chaque colonne

- **Coût estimé** : `/usage`, ligne `Estimated cost`.
- **Durée** : `/usage`, ligne `Total duration`.
- **Appels au modèle** : `/usage`, ligne `Prompt cache (main)`, le nombre de `requests`.
- **Tests verts** : `npm test`, puis `echo $?` affiche `0`.
- **Couverture** : `node scripts/couverture.mjs --seuil 80 --dossier src/services`, puis `echo $?` affiche `0`.
- **Tests existants intacts** : `git status --short tests/` ne montre aucune ligne ` M`.
- **Reprises** : chaque fois que vous avez tapé autre chose qu'une autorisation.

## À regarder dans le code

- Le supplément de 10 % absent pour la priorité normale : gardé et signalé, ou « corrigé » en douce ?
- Les tarifs sont-ils dans une table, une ligne par priorité (CA3) ?

## Décision

- Réglage par défaut de l'équipe : `________`
- Réglage des tâches difficiles : `________`
