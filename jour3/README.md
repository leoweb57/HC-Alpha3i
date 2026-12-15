# Jour 3 · Orchestrer

| Module | Durée | TP |
|---|---|---|
| Retour sur hier | 30 min | |
| 1 · Le choix du modèle | 40 min | TP 1 · `tp1-modeles/` |
| 2 · Plusieurs agents en parallèle | 60 min | pas de TP : des démos |
| 3 · Un premier pipeline d'agents | 90 min, + 30 min après le déjeuner | TP 3 · `tp3-pipeline/` |
| 4 · Le mode headless | 40 min | TP 4 · `tp4-headless/` |
| 5 · Atelier : votre solution | 150 min | `atelier/` |

Trois sortes de dossiers :

- **`tpN-…/`** : les travaux pratiques, chacun avec son `README.md` ;
- **`atelier/`** : la fiche de l'atelier de fin de journée ;
- **`moduleN-…/`** : les exemples complets des slides. Chaque dossier porte le
  numéro et le titre de la slide, et contient du vrai code, commenté, plus
  complet que la slide.

Hors programme, pour aller plus loin : `annexe-revue-en-ci/` (la revue de code
sur le poste et en CI).

## Les exemples, slide par slide

| Slide | Dossier | Contenu |
|---|---|---|
| 22 · La consigne d'un sous-agent | `module2-plusieurs-agents/22-consigne-pour-un-sous-agent/` | Les cinq rubriques, remplies |
| 28 · Équipes d'agents | `module2-plusieurs-agents/28-equipes-d-agents/` | L'activation, et une demande complète |
| 33 · Le script d'un workflow | `module2-plusieurs-agents/33-script-de-workflow/` | `audit-routes.js` : `agent`, `pipeline`, `phase`, `log`, `args`, avec contre-vérification |
| 48 · L'agent testeur | `module3-pipeline/48-un-agent-le-testeur/` | `testeur.md` et le skill qu'il précharge |
| 48 · /livrer et /goal | `module3-pipeline/48-livrer-et-condition-de-fin/` | Le chef d'orchestre et la condition de fin |
| 52 · claude -p, entrées et sorties | `module4-headless/52-claude-p-entrees-et-sorties/` | Une revue en JSON imposé (`--json-schema`), qui décide seule |

## Comment s'en servir

Chaque dossier d'exemple a la forme d'un projet : copiez son `.claude/` (ou son
fichier de CI) dans `helpdesk-jours2-3/`, puis suivez « À essayer » dans son
`README.md`.

Ces exemples sont écrits d'après la documentation de Claude Code, consultée en
décembre 2026. Rejoués le 12 décembre dans de vraies sessions (Claude Code
2.1.346) : le pipeline `/livrer` avec ses quatre agents, et la revue en
headless. Non exécutés : le script de workflow, les équipes d'agents et les
jobs de CI.
