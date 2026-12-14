// Hook Stop : quand du code a changé, lance les tests avant de laisser Claude finir.
// Code 2 : Claude ne s'arrête pas, et le message d'erreur lui revient.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const RELANCES_MAX = 3;
const DOSSIERS = ['src', 'tests'];

const entree = JSON.parse(readFileSync(0, 'utf8'));
const projet = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const compteur = path.join(os.tmpdir(), `helpdesk-stop-${entree.session_id ?? 'session'}.txt`);

// 1. Rien n'a changé dans le code : on laisse finir, sans lancer les tests.
const git = spawnSync('git', ['status', '--porcelain', '--', ...DOSSIERS], { cwd: projet, encoding: 'utf8' });
if (git.status !== 0 || git.stdout.trim() === '') process.exit(0);

// 2. Les tests.
const vitest = path.join(projet, 'node_modules', 'vitest', 'vitest.mjs');
if (!existsSync(vitest)) process.exit(0);
const tests = spawnSync(process.execPath, [vitest, 'run'], { cwd: projet, encoding: 'utf8' });
if (tests.status === 0) {
  rmSync(compteur, { force: true });
  process.exit(0);
}

// 3. Tests rouges : on relance Claude, trois fois de suite au plus.
const deja = existsSync(compteur) ? Number(readFileSync(compteur, 'utf8')) : 0;
if (deja >= RELANCES_MAX) {
  rmSync(compteur, { force: true });
  process.stdout.write(
    JSON.stringify({
      systemMessage: `Les tests échouent encore après ${RELANCES_MAX} relances : le hook laisse finir. À reprendre à la main.`,
    }),
  );
  process.exit(0);
}
writeFileSync(compteur, String(deja + 1));

const fin = (tests.stdout + tests.stderr).split('\n').slice(-40).join('\n');
process.stderr.write(`Les tests échouent. Corrige le code, pas les tests, puis relance-les.\n${fin}\n`);
process.exit(2);
