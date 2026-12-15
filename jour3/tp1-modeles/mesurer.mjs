// Lit la sortie JSON de `claude -p --output-format json` et affiche la réponse, puis les mesures.
let entree = '';
process.stdin.on('data', (morceau) => (entree += morceau));
process.stdin.on('end', () => {
  const r = JSON.parse(entree);
  console.log(r.result);
  console.log('\n-----');
  console.log(`Coût estimé : ${r.total_cost_usd.toFixed(3)} $`);
  console.log(`Temps       : ${Math.round(r.duration_ms / 1000)} s`);
  console.log(`Appels      : ${r.num_turns}`);
  console.log(`Modèles     : ${Object.keys(r.modelUsage).join(', ')}`);
});
