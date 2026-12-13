// Hook PostToolUse (Edit|Write) : passe prettier sur le fichier que Claude vient d'écrire.
// Il tourne APRÈS l'écriture : il ne peut pas l'empêcher, seulement la compléter.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const fichier = tool_input?.file_path;

// Seulement les fichiers que prettier sait formater.
if (!fichier || !/\.(ts|js|mjs|json|css|html|md)$/.test(fichier)) process.exit(0);

// shell: true pour trouver npx sous Windows (npx.cmd).
const r = spawnSync('npx', ['prettier', '--write', fichier], { encoding: 'utf8', shell: true });

// Un échec de prettier n'est pas un drame : on le dit, sans bloquer (code 0).
if (r.status !== 0) console.error(`prettier n'a pas pu formater ${fichier}`);
process.exit(0);
