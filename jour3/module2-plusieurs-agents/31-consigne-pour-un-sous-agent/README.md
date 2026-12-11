# Slide 31 · La consigne que Claude rédige pour un sous-agent

Module 2 · Déléguer. Un sous-agent ne voit pas votre conversation : il ne
reçoit que la consigne que Claude lui écrit. `consigne-testeur.md` est une
consigne complète, au format de la slide.

## Les cinq rubriques

| Rubrique | Sans elle |
|---|---|
| **Tâche** | Le sous-agent fait autre chose, ou plus |
| **Contexte** : où sont les fichiers à lire | Il redécouvre le projet, et le coût double |
| **Périmètre** : ce qu'il ne doit pas toucher | Il « corrige » le code pour faire passer ses tests |
| **Fini quand** : une condition vérifiable | Il s'arrête trop tôt, ou ne s'arrête pas |
| **Rends** : la forme du retour | Il renvoie un long récit qui remplit votre contexte |

## Qui l'écrit ?

Claude, à chaque délégation. Vous influencez cette consigne à trois endroits :

- **votre demande** : « délègue les tests au testeur, périmètre tests/ seulement » ;
- **la description de l'agent** (`.claude/agents/testeur.md`) : ce qu'il sait faire ;
- **le skill qui orchestre** (`/livrer`, slide 35) : « dans chaque délégation,
  donne le numéro du ticket et le chemin des fichiers à lire ».

Dans un workflow, le détail de chaque agent, dans `/workflows`, affiche la
consigne réellement envoyée.
