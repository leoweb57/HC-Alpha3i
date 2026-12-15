# Jour 1 · Utiliser Claude Code

Le support de la journée : [`presentation/Claude Code - Jour 1.pptx`](../presentation/).

Deux sortes de dossiers :

- **`tpN-…/`** : les travaux pratiques, chacun avec son `README.md` ;
- **`moduleN-…/`** : les exemples complets des slides. Chaque dossier porte le
  numéro et le titre de la slide, et contient du vrai code, commenté, plus
  complet que la slide.

## Les exemples, slide par slide

| Slide | Dossier | Contenu |
|---|---|---|
| 10 · Un dossier de règles | `module1-contexte/10-regles-par-dossier/` | Un `CLAUDE.md` court, cinq règles dans `.claude/rules/`, avec et sans `paths` |
| 38, 41, 45, 46 · Le skill /verifier | `module4-skills/38-46-skill-verifier/` | Le `SKILL.md` complet, tous les champs d'en-tête en commentaire |
| 51 · Anatomie d'un sous-agent | `module5-sous-agents/51-relecteur/` | `relecteur.md`, tous les champs d'en-tête en commentaire |
| 63 · Permissions | `module6-reglages-hooks/63-permissions/` | `allow`, `ask`, `deny`, et la syntaxe des règles |
| 66 · Anatomie d'un hook | `module6-reglages-hooks/66-anatomie-hook/` | `garde.mjs` : l'entrée JSON, les codes de sortie |
| 67 · Trois hooks | `module6-reglages-hooks/67-trois-hooks/` | Formater, interdire, tests avant la fin ; en Node et en version `jq` |
| 68 · Filtrer sur la commande | `module6-reglages-hooks/68-filtrer-avec-if/` | Le champ `if` |
| 69 · Demander votre accord | `module6-reglages-hooks/69-demander-votre-accord/` | Répondre en JSON : `allow`, `deny`, `ask`, `defer` |
| 70 · Rappeler l'essentiel après /compact | `module6-reglages-hooks/70-rappel-apres-compact/` | `SessionStart` avec `compact` |
| 71 · Une vérification longue | `module6-reglages-hooks/71-verification-en-arriere-plan/` | `asyncRewake` |
| 72 · Faire juger un modèle | `module6-reglages-hooks/72-faire-juger-un-modele/` | Un hook `prompt` |
| 73 · Trois précautions | `module6-reglages-hooks/73-trois-precautions/` | Un hook `Stop` avec ses garde-fous |
| 77, 78 · Ajouter le serveur MCP Playwright | `module7-mcp/77-ajouter-playwright/` | `claude mcp add` et `.mcp.json` |
| 82, 83 · claude -p | `module8-headless/82-83-claude-p/` | Un script de relecture, chaque option commentée |

## Comment s'en servir

Chaque dossier d'exemple a la forme d'un projet : copiez son `.claude/` (ou
son `.mcp.json`) dans `helpdesk/`, puis suivez « À essayer » dans son
`README.md`. Un `settings.json` existant se fusionne à la main : on ajoute les
hooks, on ne remplace pas le fichier.

Ces exemples sont écrits d'après la documentation de Claude Code, consultée en
décembre 2026. Rejoués le 12 décembre dans de vraies sessions (Claude Code
2.1.346) : le skill `/verifier` et le sous-agent `relecteur`, avec leurs
en-têtes commentés ; les hooks des slides 68 (`if`), 69 (demander l'accord) et
72 (hook `prompt`) ; le script `claude -p`. Les hooks des slides 66, 67 et 73
ont été vérifiés au terminal, avec une entrée de test, et leurs équivalents
tournent dans le TP 6. Non rejoués : la slide 70 (après `/compact`) et la
slide 71 (`asyncRewake`).
