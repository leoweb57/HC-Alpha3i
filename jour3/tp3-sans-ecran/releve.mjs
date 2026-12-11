// Lit la sortie JSON de claude -p, affiche la revue et ajoute une ligne à releve.csv.
// Usage : node releve.mjs dernier.json <modèle>
import { appendFileSync, readFileSync } from 'node:fs';

const [fichier, modele = '?'] = process.argv.slice(2);
const r = JSON.parse(readFileSync(fichier, 'utf8'));

if (r.result) console.log(r.result);

const ligne = [
  new Date().toISOString(),
  modele,
  r.subtype ?? '?',
  `${r.num_turns ?? '?'} tours`,
  `${((r.duration_ms ?? 0) / 1000).toFixed(1)} s`,
  `${(r.total_cost_usd ?? 0).toFixed(4)} $`,
].join(';');

appendFileSync(new URL('releve.csv', import.meta.url), ligne + '\n');
console.error(`\n${ligne}`);
if (r.subtype !== 'success') process.exitCode = 2; // borne atteinte, ou erreur
