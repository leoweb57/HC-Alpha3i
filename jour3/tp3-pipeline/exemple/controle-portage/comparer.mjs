#!/usr/bin/env node
// Rejoue les cas enregistrés sur l'ancien code et compare la sortie du nouveau module.
// Usage : node comparer.mjs cas.json ./nouveau-module.mjs
// Code de sortie : 0 tous les cas sont identiques · 1 un écart · 2 mauvais usage
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const [fichierCas, fichierModule] = process.argv.slice(2);
if (!fichierCas || !fichierModule) {
  console.error('Usage : node comparer.mjs cas.json ./nouveau-module.mjs');
  process.exit(2);
}

const cas = JSON.parse(readFileSync(fichierCas, 'utf8'));
const nouveau = (await import(pathToFileURL(path.resolve(fichierModule)).href)).default;

for (const [i, c] of cas.entries()) {
  const obtenu = await nouveau(c.entree);
  if (!isDeepStrictEqual(obtenu, c.sortie)) {
    console.log(`ECART  cas ${i + 1} sur ${cas.length} : ${c.nom}`);
    console.log(`  entrée  : ${JSON.stringify(c.entree)}`);
    console.log(`  attendu : ${JSON.stringify(c.sortie)}`);
    console.log(`  obtenu  : ${JSON.stringify(obtenu)}`);
    process.exit(1);
  }
}
console.log(`OK  ${cas.length} cas identiques.`);
