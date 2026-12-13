#!/usr/bin/env bash
# Relire un diff sans interaction : un script appelle Claude, il répond, il sort.
# Usage : bash relire-diff.sh [base]      (base = main par défaut)
# Il faut : claude connecté (ou ANTHROPIC_API_KEY), git, et node pour lire le JSON.
set -euo pipefail

BASE="${1:-main}"

# Le diff est envoyé sur l'entrée standard : Claude n'a pas besoin de lancer git.
git diff "$BASE"...HEAD | claude -p "Relis ce diff selon GUIDELINES.md. Liste les problèmes : fichier:ligne, gravité, une phrase." \
  --output-format json \
  --allowedTools "Read,Grep,Glob" \
  --permission-mode dontAsk \
  --max-turns 5 \
  > revue.json

# Options utilisées :
#   -p                     mode non interactif : un prompt, une réponse, fin
#   --output-format json   un objet JSON (text par défaut ; stream-json au fil de l'eau)
#   --allowedTools         outils permis sans demander : ici, lire le projet (GUIDELINES.md)
#   --permission-mode      dontAsk : tout ce qui demanderait un accord est refusé
#   --max-turns            borne le nombre de tours
# Autres options utiles :
#   --model sonnet                     le modèle
#   --max-budget-usd 0.50              un plafond de dépense (estimation)
#   --append-system-prompt-file F      ajoute un fichier de consignes au prompt système
#   --disallowedTools "Bash"           retire des outils
#   --bare                             ne charge ni CLAUDE.md, ni skills, ni hooks, ni MCP
#   --json-schema '{…}'                impose la forme de la réponse (structured_output)
#   --continue / --resume <id>         reprend une conversation

# Le JSON contient notamment : result (le texte), subtype (success, ou la raison
# de l'arrêt), is_error, num_turns, duration_ms, total_cost_usd, session_id.
node -e '
  const r = JSON.parse(require("fs").readFileSync("revue.json", "utf8"));
  console.log(r.result);
  console.error(`\n${r.subtype} · ${r.num_turns} tours · ${(r.duration_ms / 1000).toFixed(0)} s · ${r.total_cost_usd.toFixed(3)} $`);
  process.exit(r.subtype === "success" ? 0 : 1);
'
