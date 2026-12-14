#!/usr/bin/env node
// Compare la couverture de chaque fichier à un seuil. Quatre lignes au lieu d'un rapport.
// Usage : node scripts/couverture.mjs [--seuil 80] [--dossier src/services] [--modifies [base]]
//   --dossier   ne juge que les fichiers de ce dossier
//   --modifies  ne juge que les fichiers modifiés par rapport à la base Git (HEAD par défaut)
// Code de sortie : 0 tout est au-dessus du seuil · 1 un fichier est en dessous · 2 pas de rapport
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const option = (nom) => {
  const i = args.indexOf(nom);
  if (i === -1) return undefined;
  const suivant = args[i + 1];
  return suivant && !suivant.startsWith('--') ? suivant : true;
};
const seuil = Number(option('--seuil') ?? 80);
const dossier = option('--dossier');
const modifies = option('--modifies');
const projet = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();

// 1. Les tests, avec la couverture. Le rapport complet n'est pas affiché.
const vitest = path.join(projet, 'node_modules', 'vitest', 'vitest.mjs');
const tests = spawnSync(process.execPath, [vitest, 'run', '--coverage'], { cwd: projet, encoding: 'utf8' });
if (tests.status !== 0) console.log('ATTENTION  des tests échouent : la couverture est celle des tests qui passent.');

const rapport = path.join(projet, 'coverage', 'coverage-summary.json');
if (!existsSync(rapport)) {
  console.error('Pas de rapport de couverture : coverage/coverage-summary.json est introuvable.');
  process.exit(2);
}

// 2. Les fichiers à juger
let fichiers = Object.entries(JSON.parse(readFileSync(rapport, 'utf8')))
  .filter(([nom]) => nom !== 'total')
  .map(([nom, mesures]) => ({
    nom: path.relative(projet, nom).split(path.sep).join('/'),
    lignes: mesures.lines.pct,
  }));

if (typeof dossier === 'string') {
  const prefixe = dossier.replace(/\/+$/, '') + '/';
  fichiers = fichiers.filter((f) => f.nom.startsWith(prefixe));
}
if (modifies) {
  const base = typeof modifies === 'string' ? modifies : 'HEAD';
  const git = (...a) => spawnSync('git', a, { cwd: projet, encoding: 'utf8' }).stdout.split('\n');
  const racine = git('rev-parse', '--show-toplevel')[0].trim();
  const changes = new Set(
    [...git('diff', '--name-only', base), ...git('ls-files', '--others', '--exclude-standard', '--full-name')]
      .filter(Boolean)
      .map((f) => path.relative(projet, path.join(racine, f)).split(path.sep).join('/')),
  );
  fichiers = fichiers.filter((f) => changes.has(f.nom));
}

// 3. Le verdict
const largeur = Math.max(10, ...fichiers.map((f) => f.nom.length));
const sous = fichiers.filter((f) => f.lignes < seuil);
for (const f of fichiers.sort((a, b) => a.lignes - b.lignes)) {
  console.log(`${f.lignes < seuil ? 'ECHEC' : 'OK   '}  ${f.nom.padEnd(largeur)}  ${Math.round(f.lignes)} %`);
}
console.log(
  fichiers.length === 0
    ? `Seuil : ${seuil} %. Aucun fichier à juger.`
    : `Seuil : ${seuil} %. ${sous.length} fichier${sous.length > 1 ? 's' : ''} en dessous sur ${fichiers.length}.`,
);
process.exit(sous.length > 0 ? 1 : 0);
