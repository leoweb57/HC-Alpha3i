#!/usr/bin/env bash
# Hook PostToolUse lancé avec "asyncRewake": true.
#
# - Claude n'attend pas : il continue son travail pendant que le script tourne.
# - Si le script finit en code 2, Claude est réveillé, même s'il était inactif,
#   et lit stderr comme un retour.
# - Le "timeout" de settings.json s'applique toujours (ici 15 minutes).
#
# Exemple : la suite de tests complète, trop longue pour bloquer chaque modification.

cd "$CLAUDE_PROJECT_DIR" || exit 0

# Un seul lancement à la fois : si une suite tourne déjà, on ne relance pas.
VERROU=".claude/.tests-longs.verrou"
if [ -e "$VERROU" ]; then exit 0; fi
trap 'rm -f "$VERROU"' EXIT
touch "$VERROU"

SORTIE=$(npm test --silent 2>&1)
if [ $? -ne 0 ]; then
  # Les 20 dernières lignes suffisent pour savoir quoi corriger.
  echo "La suite complète échoue après ta dernière modification :" >&2
  echo "$SORTIE" | tail -n 20 >&2
  exit 2
fi
exit 0
