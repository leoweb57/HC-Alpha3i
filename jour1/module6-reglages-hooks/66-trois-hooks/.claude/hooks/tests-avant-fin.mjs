// Hook Stop : Claude veut s'arrêter. On lance les tests ; s'ils échouent, il continue.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const entree = JSON.parse(readFileSync(0, 'utf8'));

// Précaution indispensable : stop_hook_active vaut true quand Claude continue
// DÉJÀ à cause d'un hook Stop. Sans ce test, des tests qui ne passent jamais
// feraient tourner Claude en boucle. (Claude Code coupe de toute façon après
// 8 relances d'affilée.)
if (entree.stop_hook_active) process.exit(0);

const r = spawnSync('npm', ['test', '--silent'], { encoding: 'utf8', shell: true });
if (r.status === 0) process.exit(0); // tests verts : Claude peut s'arrêter

// Code 2 sur un Stop : Claude ne s'arrête pas, et lit stderr comme consigne.
// On renvoie la fin de la sortie, pas tout le rapport : il coûte des tokens.
const fin = (r.stdout + r.stderr).trim().split('\n').slice(-20).join('\n');
console.error(`Les tests échouent. Corrige avant de t'arrêter :\n${fin}`);
process.exit(2);
