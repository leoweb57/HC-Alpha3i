// Hook Stop, avec les trois précautions de la slide 72.
//   1. stop_hook_active : ne pas relancer Claude s'il continue déjà à cause de ce hook.
//   2. Un compteur de relances : au bout de 3, on laisse Claude s'arrêter.
//   3. Une sortie courte : la fin des erreurs, pas tout le rapport.
import { readFileSync, writeFileSync, existsSync, rmSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const entree = JSON.parse(readFileSync(0, 'utf8'));

// Précaution 1
if (entree.stop_hook_active) process.exit(0);

// Précaution 2 : un compteur par session, dans un fichier temporaire du projet.
const dossier = path.join(entree.cwd, '.claude', '.relances');
mkdirSync(dossier, { recursive: true });
const compteur = path.join(dossier, `${entree.session_id}.txt`);
const relances = existsSync(compteur) ? Number(readFileSync(compteur, 'utf8')) : 0;
if (relances >= 3) {
  rmSync(compteur, { force: true });
  process.exit(0); // trois essais : on rend la main à l'humain
}

const r = spawnSync('npm', ['test', '--silent'], { cwd: entree.cwd, encoding: 'utf8', shell: true });
if (r.status === 0) {
  rmSync(compteur, { force: true }); // tests verts : on remet le compteur à zéro
  process.exit(0);
}

writeFileSync(compteur, String(relances + 1));

// Précaution 3
const fin = (r.stdout + r.stderr).trim().split('\n').slice(-15).join('\n');
console.error(`Tests rouges (essai ${relances + 1} sur 3). Corrige :\n${fin}`);
process.exit(2);
