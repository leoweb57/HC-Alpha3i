# Slide 27 · Workflows : le script que Claude écrit

Module 2 · Plusieurs agents (4/5). Le script de la slide, complet, tel qu'il
serait gardé dans `.claude/workflows/audit-routes.js`. On ne l'écrit pas : on
le demande, puis on le lit et on le garde.

## Les fonctions du script

| Dans le script | Effet |
|---|---|
| `export const meta = { name, description }` | Le nom de la commande (`/audit-routes`) et sa description. En premier, valeurs en dur seulement |
| `agent(consigne, { label, schema })` | Lance un sous-agent. Avec `schema`, il rend du JSON de cette forme ; sinon du texte. Rend `null` s'il est arrêté ou en erreur |
| `pipeline(liste, f => agent(…))` | Un agent par élément, en parallèle |
| `parallel(…)` | Lance un ensemble de tâches en même temps et attend la fin de toutes |
| `phase('Audit')` | Regroupe les agents qui suivent sous un titre, dans `/workflows` |
| `log('…')` | Affiche un message au-dessus des phases |
| `args` | Ce que vous passez au lancement |
| `return` | La seule chose que Claude reçoit à la fin |

## Ce que le script ne peut pas faire

- Lire ou écrire un fichier, lancer une commande : ce sont les agents qui le font.
- `import` : pas de bibliothèque. Ce qui en demande une va dans la tâche d'un agent.
- `Date.now()`, `Math.random()`, `new Date()` : interdits, pour qu'une reprise
  relance les mêmes agents. Passez une date dans `args`.
- Vous demander quelque chose en cours de route.

Limites : 16 agents en même temps par défaut, 1 000 appels à `agent()` par
exécution, 4 096 éléments par `pipeline()`.

## La contre-vérification

La phase « Vérification » montre l'intérêt d'avoir le plan dans un script :
chaque constat est revu par un second agent qui ne connaît pas le premier. Ce
n'est pas automatique : c'est parce que le script l'écrit qu'elle a lieu. Elle
double le nombre d'agents, donc le coût.

## Garder, relancer, partager

- `s` dans `/workflows` : enregistre dans `.claude/workflows/` (le projet) ou
  `~/.claude/workflows/` (vous).
- `/reload-skills` après une modification à la main.
- Dans un plugin : un dossier `workflows/`, lancé en `/<plugin>:audit-routes`.

Ce script suit la forme de la documentation ; il n'a pas été exécuté tel quel.
Pour le modifier, lancez d'abord le skill fourni `/workflow-authoring`, qui
charge la référence complète.

Source : [Orchestrate subagents at scale with dynamic workflows](https://code.claude.com/docs/en/workflows).
