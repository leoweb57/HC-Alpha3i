#!/usr/bin/env bash
# Lance le prompt réutilisable sur le diff de la branche, en mode headless.
# Usage : bash lancer.sh [base]        (base = main par défaut)
set -euo pipefail
ICI="$(cd "$(dirname "$0")" && pwd)"
BASE="${1:-main}"

DIFF="$(git diff "$BASE"...HEAD -- src/services/penalite.ts src/services/retard.ts)"
if [ -z "$DIFF" ]; then echo "Rien à relire : le diff est vide."; exit 0; fi

# On remplace {{DIFF}} par le diff réel. Node évite les pièges de sed avec les / et les &.
PROMPT="$(DIFF="$DIFF" node -e '
  const fs = require("fs");
  process.stdout.write(fs.readFileSync(process.argv[1], "utf8").replace("{{DIFF}}", process.env.DIFF));
' "$ICI/relire-penalites.md")"

claude -p "$PROMPT" --permission-mode dontAsk --max-turns 3
