# Exemples adaptés à vos cas (Alpha 3i, Atelog)

Les mêmes outils que dans les TP sur HelpDesk, tels qu'on les écrirait pour vos projets : AutoTest, le ticket #5589, le portage du modèle horaire de myScore, la requête lente de myScore, et vos idées d'exercices.

**À lire avant de s'en servir.** Ces fichiers ont été écrits à partir de ce que vous avez transmis le 4 décembre. Sauf mention contraire, ils n'ont pas été exécutés sur vos postes, vos dépôts ni vos bases : ce sont des points de départ à ajuster en salle. Votre code, vos jeux d'essai et vos résultats de référence ne sont pas dans ce dépôt, qui est public : ils restent dans votre dépôt d'exercices.

## Par jour, module et TP

### Lundi

| Module · TP | Sur HelpDesk | Ici |
|---|---|---|
| 1 · TP 1 | CLAUDE.md court, règles | `jour1/module1-tp1-contexte/autotest/` : un CLAUDE.md et deux règles (à placer dans `.claude/rules/`) |
| 2 · TP 2 | Cartographier | `jour1/module2-tp2-analyse/portage-modele-horaire.md` : expliquer le Delphi, extraire les règles |
| 3 · TP 3 | Corriger, figer | `jour1/module3-tp3-figer/portage-modele-horaire.md` : les tests qui figent l'ancien code |
| 4 · TP 4 | Le skill `/verifier` | `jour1/module4-tp4-skill/` : `/verifier` pour AutoTest, un skill de portage à confronter au vôtre |
| 5 · TP 5 | Trois explorateurs | `jour1/module5-tp5-sous-agents/carte-du-delphi.md` : un sous-agent par lot d'unités |
| 6 · TP 6 | Permissions et hooks | `jour1/module6-tp6-hooks/` : AutoTest (fichier de configuration interdit, `.bat` en CRLF), portage (références protégées) |

### Mardi

| Module · TP | Sur HelpDesk | Ici |
|---|---|---|
| 1 · TP 1 | Réécrire un prompt | `jour2/module1-tp1-prompts/analyse-ecarts.md` : du besoin d'un client au paramétrage |
| 2 · TP 2 et 2 bis | Skills à arguments | `jour2/module2-tp2bis-skills/` : cas de test depuis des critères d'acceptation, cahier des charges depuis une demande, spécifique ERP |
| 3 · TP 3 | Le plugin de l'équipe | `jour2/module3-tp3-plugin/plugin-equipe.md` : une skill, deux hooks, votre GitLab, un poste neuf |
| 4 · TP 4 | Serveur MCP, permissions | `jour2/module4-tp4-mcp/requete-lente/` : un hook qui tient les règles de l'énoncé sur `sqlcmd` (testé sur des commandes simulées) ; `base-de-demonstration.md` |

### Mercredi

| Module · TP | Sur HelpDesk | Ici |
|---|---|---|
| 2 · TP 2 | Le pipeline `/livrer` | `jour3/module2-tp2-pipeline/` : le portage avec `comparer.mjs` comme contrôle, le ticket #5589 avant de lancer |
| 3 · TP 3 | Le relecteur par `claude -p` | `jour3/module3-tp3-headless/sans-pilotage.md` : un portage lancé par une commande, la pré-analyse des issues |
| 4 · TP 4 | La revue en CI | `jour3/module4-tp4-ci/` : la chaîne minimale d'AutoTest, le renvoi vers le job GitLab |
| 4 · TP 5 | Le plan de test | `jour3/module4-tp5-plan-de-test/ticket-5589-plan-de-test.md` |

`idees-d-exercices.md` : vos dix idées, placées dans les modules, avec ce qu'il faut apporter en salle.

## Ce qui manque, et qu'on fera en salle

- CIMAG 19 : pas de code reçu. Le contexte (CLAUDE.md, règles Angular, NestJS, Delphi, WinDev) s'écrit en séance, sur votre dépôt.
- Le portage WinDev (exercice 1b) et l'exercice 2 (Angular) : pas reçus.
- myScore sur la base de test du serveur R&D : pas encore installé le 4 décembre. Sans lui, le portage se compare aux sept cas déjà relevés sur le Delphi.
- Le diagnostic d'incident : pas de journaux reçus.
- Le ticket #5589 : la maquette n'a pas été transmise, et huit points sont encore ouverts dans le cahier des charges.
