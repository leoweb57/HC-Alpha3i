# Jour 1 · Utiliser Claude Code

Deux sortes de dossiers :

- **`tpN-…/`** : les travaux pratiques, chacun avec son `README.md` ;
- **`moduleN-…/`** : les exemples complets des slides. Chaque dossier porte le
  numéro et le titre de la slide, et contient du vrai code, commenté, plus
  complet que la slide.

## Les exemples, slide par slide

| Slide | Dossier | Contenu |
|---|---|---|
| 10 · Un dossier de règles | `module1-contexte/10-regles-par-dossier/` | Un `CLAUDE.md` court, cinq règles dans `.claude/rules/`, avec et sans `paths` |
| 38, 41, 44 · Le skill /verifier | `module4-skills/38-44-skill-verifier/` | Le `SKILL.md` complet, tous les champs d'en-tête en commentaire |
| 50 · Anatomie d'un sous-agent | `module5-sous-agents/50-relecteur/` | `relecteur.md`, tous les champs d'en-tête en commentaire |
| 62 · Permissions | `module6-reglages-hooks/62-permissions/` | `allow`, `ask`, `deny`, et la syntaxe des règles |
| 65 · Anatomie d'un hook | `module6-reglages-hooks/65-anatomie-hook/` | `garde.mjs` : l'entrée JSON, les codes de sortie |
| 66 · Trois hooks | `module6-reglages-hooks/66-trois-hooks/` | Formater, interdire, tests avant la fin ; en Node et en version `jq` |
| 67 · Filtrer sur la commande | `module6-reglages-hooks/67-filtrer-avec-if/` | Le champ `if` |
| 68 · Demander votre accord | `module6-reglages-hooks/68-demander-votre-accord/` | Répondre en JSON : `allow`, `deny`, `ask`, `defer` |
| 69 · Rappeler l'essentiel après /compact | `module6-reglages-hooks/69-rappel-apres-compact/` | `SessionStart` avec `compact` |
| 70 · Une vérification longue | `module6-reglages-hooks/70-verification-en-arriere-plan/` | `asyncRewake` |
| 71 · Faire juger un modèle | `module6-reglages-hooks/71-faire-juger-un-modele/` | Un hook `prompt` |
| 72 · Trois précautions | `module6-reglages-hooks/72-trois-precautions/` | Un hook `Stop` avec ses garde-fous |
| 75 · Brancher un serveur | `module7-mcp/75-brancher-un-serveur/` | `claude mcp add` et `.mcp.json` |
| 79, 80 · claude -p | `module8-headless/79-80-claude-p/` | Un script de relecture, chaque option commentée |

## Comment s'en servir

Chaque dossier d'exemple a la forme d'un projet : copiez son `.claude/` (ou
son `.mcp.json`) dans `helpdesk/`, puis suivez « À essayer » dans son
`README.md`. Un `settings.json` existant se fusionne à la main : on ajoute les
hooks, on ne remplace pas le fichier.

Ces exemples sont écrits d'après la documentation de Claude Code, consultée en
décembre 2026. Rejoués le 12 décembre dans de vraies sessions (Claude Code
2.1.346) : le skill `/verifier` et le sous-agent `relecteur`, avec leurs
en-têtes commentés ; les hooks des slides 67 (`if`), 68 (demander l'accord) et
71 (hook `prompt`) ; le script `claude -p`. Les hooks des slides 65, 66 et 72
ont été vérifiés au terminal, avec une entrée de test, et leurs équivalents
tournent dans le TP 6. Non rejoués : la slide 69 (après `/compact`) et la
slide 70 (`asyncRewake`).
