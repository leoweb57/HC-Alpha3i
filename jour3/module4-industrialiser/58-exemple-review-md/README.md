# Slide 58 · Exemple : les consignes d'une code review

Module 4 · La revue. Le `REVIEW.md` complet du TP 4. Un seul fichier de
consignes, lu par les trois scénarios :

| Scénario | Comment il lit `REVIEW.md` |
|---|---|
| 1 · `/code-review` sur votre poste | Tout seul, à la racine du dépôt, sur la branche par défaut d'`origin` |
| 2 · Un job de CI avec `claude -p` | Vous le passez : `--append-system-prompt-file`, pris sur la branche cible |
| 3 · Code Review géré (GitHub) | Tout seul, sur la branche de base de la PR |

## Les rubriques, et pourquoi

| Rubrique | Sans elle |
|---|---|
| **Important veut dire** | Tout devient important, ou rien |
| **Cinq détails au plus** | La revue noie les constats graves sous les remarques |
| **Ne pas signaler** | Claude répète ce que le linter dit déjà |
| **Toujours vérifier** | Les règles propres à votre projet ne sont jamais regardées |
| **Ce que tu rends** | Une forme différente à chaque revue |
| **La dernière phrase** | Une consigne glissée dans un commentaire de la PR pourrait être suivie |

Remplacez les règles de « Toujours vérifier » par les vôtres : ce sont celles
de HelpDesk.

Source : [Customize Code Review](https://code.claude.com/docs/en/code-review-customize).
