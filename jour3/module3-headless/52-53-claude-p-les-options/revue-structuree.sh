#!/usr/bin/env bash
# La revue de la slides 52 et 53, avec une réponse STRUCTURÉE : au lieu d'un texte,
# Claude rend un JSON de forme imposée (--json-schema). Un script peut alors
# compter les constats importants et décider, sans relire le texte.
#
# Usage, depuis le dossier du projet : bash revue-structuree.sh [base Git]
# Sortie : 0 aucun constat important · 1 au moins un · 2 la revue n'a pas abouti.
set -u
ICI="$(cd "$(dirname "$0")" && pwd)"
BASE="${1:-HEAD}"

# La forme de la réponse : une liste de constats, chacun avec sa gravité.
SCHEMA='{
  "type": "object",
  "required": ["constats"],
  "properties": {
    "constats": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["gravite", "fichier", "ligne", "probleme"],
        "properties": {
          "gravite":  { "type": "string", "enum": ["important", "detail"] },
          "fichier":  { "type": "string" },
          "ligne":    { "type": "integer" },
          "probleme": { "type": "string" }
        }
      }
    }
  }
}'

claude -p "Relis le diff entre $BASE et l'état courant (git diff $BASE). Rends les constats." \
  --model sonnet \
  --permission-mode dontAsk \
  --allowedTools "Read,Grep,Glob,Bash(git diff *)" \
  --append-system-prompt-file "$ICI/REVIEW.md" \
  --max-turns 15 \
  --max-budget-usd 0.5 \
  --output-format json \
  --json-schema "$SCHEMA" > revue.json

# Options :
#   --model               sonnet : une relecture n'a pas besoin du plus gros modèle
#   --permission-mode     dontAsk : tout ce qui demanderait un accord est refusé
#   --allowedTools        lire le projet, et git diff, rien d'autre
#   --append-system-prompt-file  les consignes de revue, ajoutées au prompt système
#   --max-turns           borne le nombre de tours
#   --max-budget-usd      plafond de dépense, estimé côté client
#   --output-format json  un objet JSON avec result, subtype, num_turns, total_cost_usd…
#   --json-schema         impose la forme : la réponse est dans structured_output
# Pour un job de CI dans un dépôt inconnu, ajoutez --bare : ni CLAUDE.md, ni
# skills, ni hooks, ni serveurs MCP du dépôt (il faut alors ANTHROPIC_API_KEY).

node -e '
  const r = JSON.parse(require("fs").readFileSync("revue.json", "utf8"));
  if (r.subtype !== "success" || !r.structured_output) {
    console.error(`Revue non aboutie : ${r.subtype}`);
    process.exit(2);
  }
  const { constats } = r.structured_output;
  for (const c of constats) console.log(`${c.gravite.padEnd(9)} ${c.fichier}:${c.ligne}  ${c.probleme}`);
  const importants = constats.filter((c) => c.gravite === "important").length;
  console.error(`\n${constats.length} constats, dont ${importants} importants · ${r.num_turns} tours · ${r.total_cost_usd.toFixed(3)} $`);
  process.exit(importants > 0 ? 1 : 0);
'
