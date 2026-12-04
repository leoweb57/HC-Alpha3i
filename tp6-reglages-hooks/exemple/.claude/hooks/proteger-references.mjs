// Hook PreToolUse (Edit|Write) : refuse de modifier les fichiers de référence.
// Pour un portage ou une refactorisation : les résultats attendus et le script qui compare
// ne doivent pas pouvoir être « arrangés » pour que la vérification passe.
// Non branché dans settings.json : ajoutez-le quand vous avez des références à protéger.
//
//   "PreToolUse": [{ "matcher": "Edit|Write",
//     "hooks": [{ "type": "command", "command": "node",
//                 "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/proteger-references.mjs"] }] }]
//
// Limite : ce hook ne voit que les outils d'écriture. Une commande shell (sed, redirection) passe à côté :
// pour une vraie protection, mettez aussi les références en lecture seule ou hors du dépôt de travail.
import { readFileSync } from 'node:fs';
import path from 'node:path';

// Chemins relatifs à la racine du projet. Un dossier se termine par « / ».
const PROTEGES = ['references/', 'tests/reference/', 'comparer.mjs'];

const entree = JSON.parse(readFileSync(0, 'utf8'));
const fichier = entree.tool_input?.file_path;
if (!fichier) process.exit(0);

const projet = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const relatif = path.relative(projet, path.resolve(projet, fichier)).split(path.sep).join('/');

const touche = PROTEGES.find((p) => (p.endsWith('/') ? relatif.startsWith(p) : relatif === p));
if (touche) {
  process.stderr.write(
    `${relatif} est un fichier de référence (${touche}) : il ne se modifie pas. ` +
      'Si la vérification échoue, corrige le code. Si la référence te semble fausse, dis-le et arrête-toi.\n',
  );
  process.exit(2);
}
process.exit(0);
