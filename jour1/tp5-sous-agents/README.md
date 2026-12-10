# TP 5 · Un relecteur qui apprend, trois explorateurs (25 min)

## Point de départ : au choix

### Sur HelpDesk

Le changement du TP 4 est toujours là, corrigé ou non.

### Sur votre projet

- **myScore (Delphi)** : la carte de migration : un sous-agent explorateur par lot d'unités, un format de réponse imposé. Le guide : [`alpha3i/jour1/module5-tp5-sous-agents/carte-du-delphi.md`](../../alpha3i/jour1/module5-tp5-sous-agents/carte-du-delphi.md).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Créer.** `helpdesk/.claude/agents/relecteur.md` : pas de Bash, une mémoire de projet, un rôle précis. Vérifiez avec `/agents`.
2. **Déléguer.** « Fais relire mes changements par le relecteur. » Corrigez-le une fois, par exemple : « un test manquant est bloquant chez nous, pas une remarque ». Relancez dans une session neuve : la note est-elle dans `.claude/agent-memory/relecteur/` ?
3. **Paralléliser.** Notez `/usage`, lancez le prompt de `trois-explorateurs.md`, puis relisez `/usage`.

## C'est réussi quand

- Le sous-agent rend une revue sans avoir modifié un seul fichier du code.
- Votre correction est écrite dans sa mémoire, et il l'applique à la revue suivante.
- Vous avez le coût des trois explorations, et vous savez dire si le parallèle valait le coup.

## Exemple

`exemple/.claude/agents/relecteur.md`. À adapter : le rôle, les outils, le modèle.

## À retenir

- Le sous-agent ne voit ni votre conversation, ni vos fichiers ouverts. Tout ce qu'il doit savoir est dans la consigne de délégation ou dans son fichier.
- `memory: project` lui donne le droit d'écrire dans son dossier de mémoire, même sans `Write` dans `tools`. Relisez ce dossier de temps en temps : il se commite avec le projet.
- Trois explorateurs coûtent à peu près trois fois plus qu'un. Ils font gagner du temps, pas des tokens.

## Sur votre projet

- Un explorateur par module ou par dossier, avec la même question pour tous : la synthèse compare des réponses de même forme.
- Pour un incident : un explorateur par fichier de journal, chacun rend une chronologie. Le contexte principal ne reçoit que les trois chronologies.
