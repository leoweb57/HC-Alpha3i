// Hook PreToolUse du skill /refactorer : pendant une refactorisation, un test existant ne bouge pas.
// Les tests de caractérisation vont dans un nouveau fichier *.caracterisation.test.ts : celui-là reste libre.
// Code 0 : l'écriture passe. Code 2 : elle est refusée, et Claude reçoit le message.
import { readFileSync } from 'node:fs';

const entree = JSON.parse(readFileSync(0, 'utf8') || '{}');
const chemin = String(entree.tool_input?.file_path ?? '').replaceAll('\\', '/');

const estUnTest = /\.test\.ts$/.test(chemin);
const estCaracterisation = /\.caracterisation\.test\.ts$/.test(chemin);

if (estUnTest && !estCaracterisation) {
  console.error(`Refactorisation en cours : ${chemin} est un test existant, il ne bouge pas. Corrige le code. Les nouveaux tests vont dans un fichier *.caracterisation.test.ts.`);
  process.exit(2);
}
process.exit(0);
