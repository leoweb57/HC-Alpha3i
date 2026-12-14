// Hook PostToolUse (Edit|Write) : met au format le fichier que Claude vient de modifier.
// Entrée : un objet JSON sur l'entrée standard. Sortie : code 0, toujours.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const entree = JSON.parse(readFileSync(0, 'utf8'));
const fichier = entree.tool_input?.file_path;
const projet = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();

const EXTENSIONS = ['.ts', '.js', '.mjs', '.json', '.css', '.html'];
if (!fichier || !EXTENSIONS.includes(path.extname(fichier)) || !existsSync(fichier)) process.exit(0);

// Hors du projet, ou dans node_modules : on ne touche à rien.
const relatif = path.relative(projet, fichier);
if (relatif.startsWith('..') || relatif.includes('node_modules')) process.exit(0);

const prettier = path.join(projet, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
if (!existsSync(prettier)) process.exit(0);

spawnSync(process.execPath, [prettier, '--write', '--log-level', 'warn', fichier], {
  cwd: projet,
  stdio: 'ignore',
});
process.exit(0);
