# Jour 1 · TP 5 · Un relecteur qui apprend, trois explorateurs (25 min)

## Ce que vous allez faire

Créer un sous-agent relecteur qui retient vos corrections, puis lancer trois sous-agents en parallèle et mesurer ce que ça coûte.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Créer (8 min) | Vous écrivez le fichier du relecteur | `/agents` le liste |
| 2. Déléguer (10 min) | Vous lui faites relire vos changements, vous le corrigez une fois | Il retient la correction d'une session à l'autre |
| 3. Paralléliser (7 min) | Trois explorateurs sur trois dossiers | Le coût, avant et après |

## Point de départ : au choix

- **Sur HelpDesk** : le changement du TP 4 est toujours là, corrigé ou non. Lancez `claude` depuis `helpdesk/`.
- **Sur votre projet** : **myScore (Delphi)**, la carte de migration : un sous-agent explorateur par lot d'unités, avec un format de réponse imposé. Le guide : [`alpha3i/jour1/module5-tp5-sous-agents/carte-du-delphi.md`](../../alpha3i/jour1/module5-tp5-sous-agents/carte-du-delphi.md).

  Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## Étape 1 · Créer le relecteur (8 min)

Créez le fichier `helpdesk/.claude/agents/relecteur.md`. L'en-tête :

```markdown
---
name: relecteur
description: Relit une modification de code sans l'avoir écrite. À utiliser avant un commit, ou quand on demande une relecture.
tools: Read, Grep, Glob
model: sonnet
memory: project
---
```

| Champ | Ce qu'il fait |
|---|---|
| `tools` | Il peut lire et chercher, pas modifier ni lancer de commande |
| `model` | Un modèle moins cher que celui de la session suffit pour relire |
| `memory: project` | Il a un dossier de notes, gardé d'une session à l'autre |

Sous l'en-tête, écrivez son rôle : ce qu'il cherche (un bug, une faille, un écart à `GUIDELINES.md`, un test manquant), dans quel ordre, et sous quelle forme il rend sa revue. Commencez par « Lis ta mémoire et applique-la ».

Dans Claude, tapez `/agents`.

**Vous devez voir** : `relecteur` dans la liste.

## Étape 2 · Déléguer et corriger (10 min)

Demandez :

```text
Fais relire mes changements par le relecteur.
```

**Vous devez voir** : une revue, et aucun fichier du code modifié.

Corrigez-le une fois, par exemple :

```text
Dis au relecteur : chez nous, un test manquant est bloquant, pas une remarque. Qu'il le note dans sa mémoire.
```

Ouvrez une session neuve (`/clear`) et redemandez une relecture.

**Vous devez voir** : un fichier dans `.claude/agent-memory/relecteur/` qui contient votre correction, et le test manquant classé « bloquant » dans la nouvelle revue.

## Étape 3 · Paralléliser (7 min)

Tapez `/usage` et notez le chiffre. Puis collez le prompt de `trois-explorateurs.md` : trois sous-agents Explore, un par dossier (`src/routes`, `src/services`, `src/depot`), avec les trois mêmes questions.

Quand c'est fini, retapez `/usage`.

**Vous devez voir** : un tableau final, une ligne par dossier. Et la différence de coût entre les deux `/usage`.

## C'est réussi quand

- Le relecteur rend une revue sans avoir modifié un seul fichier du code.
- Votre correction est dans sa mémoire, et il l'applique à la revue suivante.
- Vous avez le coût des trois explorations, et vous savez dire si le parallèle valait le coup.

## Bon à savoir

- Le sous-agent ne voit ni votre conversation, ni vos fichiers ouverts. Ce qu'il doit savoir est dans la demande ou dans son fichier.
- `memory: project` lui permet d'écrire dans son dossier de mémoire, même sans `Write` dans `tools`. Relisez ce dossier de temps en temps : il se commite avec le projet.
- Trois explorateurs coûtent à peu près trois fois plus qu'un. Ils font gagner du temps, pas des tokens.

## Exemple

`exemple/.claude/agents/relecteur.md`. À adapter : le rôle, les outils, le modèle.

## Sur votre projet

- Un explorateur par module ou par dossier, avec la même question pour tous : la synthèse compare des réponses de même forme.
- Pour un incident : un explorateur par fichier de journal, chacun rend une chronologie. La conversation principale ne reçoit que les trois chronologies.
