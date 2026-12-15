#!/usr/bin/env node
// Hook PreToolUse d'un agent du pipeline : refuse Edit et Write dans un dossier interdit.
// Usage, dans l'en-tête de l'agent : node .../proteger-dossier.mjs src/
// Code 2 : l'outil est bloqué, et le message sur stderr est renvoyé à l'agent.
import path from 'node:path';

const interdit = process.argv[2];
let entree = '';
process.stdin.on('data', (m) => (entree += m));
process.stdin.on('end', () => {
  const { tool_input = {}, cwd = process.cwd() } = JSON.parse(entree || '{}');
  const fichier = tool_input.file_path;
  if (!interdit || !fichier) process.exit(0);
  const racine = process.env.CLAUDE_PROJECT_DIR || cwd;
  const relatif = path.relative(racine, path.resolve(cwd, fichier)).split(path.sep).join('/');
  if (relatif === interdit.replace(/\/$/, '') || relatif.startsWith(interdit.replace(/\/?$/, '/'))) {
    console.error(`Refusé : cet agent ne modifie pas ${interdit}. Écris-le dans ton rapport à la place.`);
    process.exit(2);
  }
  process.exit(0);
});
