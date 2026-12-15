#!/usr/bin/env bash
# Le relecteur du pipeline, lancé en headless : une commande claude -p.
# Usage, depuis jour3/tp3-headless : bash relire.sh [dossier du projet] [base Git]
set -u
ICI="$(cd "$(dirname "$0")" && pwd)"
PROJET="${1:-$ICI/../../../helpdesk-jours2-3}"
BASE="${2:-HEAD}"

# Les réglages à faire varier pendant le TP.
MODELE="sonnet"
OUTILS="Read,Grep,Glob,Bash(git diff *)"
TOURS_MAX=15
BUDGET_MAX=0.5   # dollars

cd "$PROJET" || exit 1
claude -p "Relis le diff entre $BASE et l'état courant du projet (git diff $BASE -- .). Rends les constats." \
  --model "$MODELE" \
  --permission-mode dontAsk \
  --allowedTools "$OUTILS" \
  --append-system-prompt-file "$ICI/REVIEW.md" \
  --max-turns "$TOURS_MAX" \
  --max-budget-usd "$BUDGET_MAX" \
  --output-format json > "$ICI/dernier.json"

node "$ICI/releve.mjs" "$ICI/dernier.json" "$MODELE"
