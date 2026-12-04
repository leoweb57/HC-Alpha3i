// Hook PostToolUse (Edit|Write) : refuse un .bat dont les fins de ligne ne sont pas en CRLF.
// Code 2 : le message revient à Claude, qui corrige.
import { existsSync, readFileSync } from 'node:fs';

const entree = JSON.parse(readFileSync(0, 'utf8'));
const fichier = entree.tool_input?.file_path ?? '';
if (!/\.(bat|cmd)$/i.test(fichier) || !existsSync(fichier)) process.exit(0);

const contenu = readFileSync(fichier, 'latin1');
const lfSeuls = (contenu.match(/(?<!\r)\n/g) ?? []).length;
if (lfSeuls > 0) {
  process.stderr.write(
    `${fichier} : ${lfSeuls} fin(s) de ligne en LF. Un .bat doit être en CRLF, sinon cmd.exe l'exécute mal. ` +
      'Réécris le fichier avec des fins de ligne CRLF.\n',
  );
  process.exit(2);
}
process.exit(0);
