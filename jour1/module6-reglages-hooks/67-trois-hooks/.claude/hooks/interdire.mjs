// Hook PreToolUse (Bash) : refuse les commandes dangereuses avant qu'elles partent.
import { readFileSync } from 'node:fs';

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const commande = tool_input?.command ?? '';

// Une ligne par interdit : le motif, et la raison renvoyée à Claude.
const interdits = [
  [/\brm\s+-[a-zA-Z]*[rR][a-zA-Z]*f|\brm\s+-[a-zA-Z]*f[a-zA-Z]*[rR]/, 'rm -rf interdit : supprime fichier par fichier.'],
  [/\bgit\s+push\b.*(--force\b|\s-f\b)/, 'git push --force interdit : demande à un humain.'],
  [/\bgit\s+reset\s+--hard\b/, 'git reset --hard interdit : propose un git stash.'],
];

for (const [motif, raison] of interdits) {
  if (motif.test(commande)) {
    console.error(raison);
    process.exit(2); // bloqué, la raison va à Claude
  }
}
process.exit(0);
