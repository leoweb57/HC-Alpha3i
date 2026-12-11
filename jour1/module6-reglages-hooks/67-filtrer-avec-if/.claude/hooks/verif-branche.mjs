// Hook PreToolUse, filtré par "if": "Bash(git push *)" : il ne tourne QUE pour un git push.
// Sans le "if", il serait lancé à chaque commande Bash, pour rien.
// Il refuse un push depuis main ou vers main.
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const { tool_input, cwd } = JSON.parse(readFileSync(0, 'utf8'));
const commande = tool_input?.command ?? '';

// La branche courante, dans le dossier de la session.
const branche = execSync('git rev-parse --abbrev-ref HEAD', { cwd, encoding: 'utf8' }).trim();

if (branche === 'main' || /\bgit\s+push\b.*\bmain\b/.test(commande)) {
  console.error(`Push refusé : tu es sur « ${branche} ». Crée une branche ticket/<numéro> et pousse-la.`);
  process.exit(2);
}
process.exit(0);
