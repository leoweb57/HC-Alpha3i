# Slide 27 · Un skill de refactorisation

Module 2 · Refactorisation. Le skill `/refactorer` du TP 2 bis de mardi, complet,
avec le script de couverture qu'il utilise.

## L'en-tête de la slide

| Champ | Pourquoi |
|---|---|
| `argument-hint: "[fichier ou fonction]"` | L'aide affichée après `/refactorer` |
| `disable-model-invocation: true` | Une refactorisation se décide : Claude ne la lance pas seul |
| `effort: high` | Plus de réflexion pour ce tour : le plan compte plus que la vitesse |

`effort` accepte `low`, `medium`, `high`, `xhigh` et `max`, selon le modèle.

## Les étapes

1. Les tests sont verts, sinon on s'arrête.
2. Le filet : sous le seuil de couverture, des tests de caractérisation d'abord.
3. Le plan, validé par vous avant toute modification.
4. Un pas, les tests ; un test rouge, on annule le pas.
5. Le bilan : le diff résumé, les tests, ce qui reste douteux.

## À essayer

Dans `helpdesk-jours2-3/`, `/refactorer src/services/penalite.ts`.

Le même skill se trouve dans `tp2bis-skills-doc-refacto/exemple/` et dans le
plugin du TP 3.
