// Hook PreToolUse : bloque « rm -rf » avant que Claude ne le lance.
//
// Claude Code lance ce script avant chaque appel à l'outil Bash (le « matcher »
// de settings.json), et lui envoie l'appel en JSON sur l'entrée standard.
// Le script répond par son code de sortie :
//   0 → l'action passe ;
//   2 → l'action est bloquée, et le texte écrit sur stderr est renvoyé à Claude,
//       qui peut changer d'approche ;
//   autre code → erreur du hook, signalée, mais l'action passe quand même.
import { readFileSync } from 'node:fs';

// L'entrée ressemble à ceci (champs principaux) :
// {
//   "session_id": "…", "cwd": "/chemin/du/projet",
//   "hook_event_name": "PreToolUse", "permission_mode": "default",
//   "tool_name": "Bash",
//   "tool_input": { "command": "rm -rf build", "description": "…" }
// }
const action = JSON.parse(readFileSync(0, 'utf8'));
const commande = action.tool_input?.command ?? '';

// \s+ : un ou plusieurs espaces ; -[a-z]*r[a-z]*f… couvre -rf, -fr, -Rf.
if (/\brm\s+-[a-zA-Z]*[rR][a-zA-Z]*f|\brm\s+-[a-zA-Z]*f[a-zA-Z]*[rR]/.test(commande)) {
  console.error('rm -rf interdit : supprime fichier par fichier, en nommant chaque fichier.');
  process.exit(2); // bloqué : Claude reçoit le message ci-dessus
}

process.exit(0); // l'action passe
