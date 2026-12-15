# Jour 3 · Orchestrer et industrialiser

Deux sortes de dossiers :

- **`tpN-…/`** : les travaux pratiques, chacun avec son `README.md` ;
- **`atelier/`** : la fiche de la discussion du module 6, « Quel workflow pour votre équipe ? » ;
- **`moduleN-…/`** : les exemples complets des slides. Chaque dossier porte le
  numéro et le titre de la slide, et contient du vrai code, commenté, plus
  complet que la slide.

## Les exemples, slide par slide

| Slide | Dossier | Contenu |
|---|---|---|
| 22 · La consigne d'un sous-agent | `module2-plusieurs-agents/22-consigne-pour-un-sous-agent/` | Les cinq rubriques, remplies |
| 28 · Équipes d'agents | `module2-plusieurs-agents/28-equipes-d-agents/` | L'activation, et une demande complète |
| 33 · Le script d'un workflow | `module2-plusieurs-agents/33-script-de-workflow/` | `audit-routes.js` : `agent`, `pipeline`, `phase`, `log`, `args`, avec contre-vérification |
| 46 · L'agent testeur | `module2-plusieurs-agents/46-un-agent-le-testeur/` | `testeur.md` et le skill qu'il précharge |
| 47, 49 · /livrer et /goal | `module2-plusieurs-agents/47-49-livrer-et-condition-de-fin/` | Le chef d'orchestre et la condition de fin |
| 56 · claude -p | `module3-headless/56-claude-p-le-mode-headless/` | Une revue en JSON imposé (`--json-schema`), qui décide seule |
| 64 · Scénario 1 : sur votre poste | `module4-industrialiser/64-scenario1-code-review-sur-votre-poste/` | Toutes les formes de `/code-review` |
| 66 · Scénario 2 : GitLab CI | `module4-industrialiser/66-scenario2-gitlab-ci/` | `.gitlab-ci.yml` complet, commenté |
| 67 · Scénario 2 : GitHub Actions | `module4-industrialiser/67-scenario2-github-actions/` | Le plugin officiel, et un relecteur maison |
| 69 · REVIEW.md | `module4-industrialiser/69-exemple-review-md/` | Les consignes de revue, rubrique par rubrique |

## Comment s'en servir

Chaque dossier d'exemple a la forme d'un projet : copiez son `.claude/` (ou son
fichier de CI) dans `helpdesk-jours2-3/`, puis suivez « À essayer » dans son
`README.md`.

Ces exemples sont écrits d'après la documentation de Claude Code, consultée en
décembre 2026. Rejoués le 12 décembre dans de vraies sessions (Claude Code
2.1.346) : le pipeline `/livrer` avec ses quatre agents, et la revue en
headless. Non exécutés : le script de workflow, les équipes d'agents et les
jobs de CI.
