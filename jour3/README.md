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
| 24 · Équipes d'agents | `module2-plusieurs-agents/24-equipes-d-agents/` | L'activation, et une demande complète |
| 27 · Le script d'un workflow | `module2-plusieurs-agents/27-script-de-workflow/` | `audit-routes.js` : `agent`, `pipeline`, `phase`, `log`, `args`, avec contre-vérification |
| 31 · La consigne d'un sous-agent | `module2-plusieurs-agents/31-consigne-pour-un-sous-agent/` | Les cinq rubriques, remplies |
| 34 · L'agent testeur | `module2-plusieurs-agents/34-un-agent-le-testeur/` | `testeur.md` et le skill qu'il précharge |
| 35, 37 · /livrer et /goal | `module2-plusieurs-agents/35-37-livrer-et-condition-de-fin/` | Le chef d'orchestre et la condition de fin |
| 45 · claude -p | `module3-headless/45-claude-p-le-mode-headless/` | Une revue en JSON imposé (`--json-schema`), qui décide seule |
| 53 · Scénario 1 : sur votre poste | `module4-industrialiser/53-scenario1-code-review-sur-votre-poste/` | Toutes les formes de `/code-review` |
| 55 · Scénario 2 : GitLab CI | `module4-industrialiser/55-scenario2-gitlab-ci/` | `.gitlab-ci.yml` complet, commenté |
| 56 · Scénario 2 : GitHub Actions | `module4-industrialiser/56-scenario2-github-actions/` | Le plugin officiel, et un relecteur maison |
| 58 · REVIEW.md | `module4-industrialiser/58-exemple-review-md/` | Les consignes de revue, rubrique par rubrique |

## Comment s'en servir

Chaque dossier d'exemple a la forme d'un projet : copiez son `.claude/` (ou son
fichier de CI) dans `helpdesk-jours2-3/`, puis suivez « À essayer » dans son
`README.md`.

Ces exemples sont écrits d'après la documentation de Claude Code, consultée en
décembre 2026. Rejoués le 12 décembre dans de vraies sessions (Claude Code
2.1.346) : le pipeline `/livrer` avec ses quatre agents, et la revue en
headless. Non exécutés : le script de workflow, les équipes d'agents et les
jobs de CI.
