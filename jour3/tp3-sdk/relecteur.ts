// Le relecteur du pipeline, lancé par un script : la même boucle que dans le terminal, configurée ici.
// Usage, depuis jour3/tp3-sdk : npx tsx relecteur.ts [dossier du projet] [base Git]
// Il faut une clé API dans ANTHROPIC_API_KEY.
import { appendFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { query } from '@anthropic-ai/claude-agent-sdk';

const projet = path.resolve(process.argv[2] ?? '../../helpdesk-jours2-3');
const base = process.argv[3] ?? 'HEAD';
const consignes = readFileSync(new URL('REVIEW.md', import.meta.url), 'utf8');

// Les réglages à faire varier pendant le TP.
const MODELE = 'sonnet';
const OUTILS = ['Read', 'Grep', 'Glob', 'Bash(git diff *)'];
const TOURS_MAX = 15;
const BUDGET_MAX = 0.5; // dollars

const debut = Date.now();
for await (const message of query({
  prompt: `Relis le diff entre ${base} et l'état courant (git diff ${base}). Rends les constats.`,
  options: {
    cwd: projet,
    model: MODELE,
    allowedTools: OUTILS, // pré-autorisés
    permissionMode: 'dontAsk', // tout le reste est refusé, sans question
    systemPrompt: { type: 'preset', preset: 'claude_code', append: consignes },
    maxTurns: TOURS_MAX,
    maxBudgetUsd: BUDGET_MAX,
  },
})) {
  if (message.type === 'assistant') {
    for (const bloc of message.message.content) {
      if (bloc.type === 'text') console.log(bloc.text);
      if (bloc.type === 'tool_use') console.error(`  [outil] ${bloc.name}`);
    }
  }
  if (message.type === 'result') {
    const cout = message.total_cost_usd ?? 0;
    const ligne = [
      new Date().toISOString(),
      MODELE,
      message.subtype,
      `${message.num_turns} tours`,
      `${((Date.now() - debut) / 1000).toFixed(1)} s`,
      `${cout.toFixed(4)} $`,
    ].join(';');
    appendFileSync(new URL('releve.csv', import.meta.url), ligne + '\n');
    console.error(`\n${ligne}`);
    if (message.subtype !== 'success') process.exitCode = 2; // borne atteinte, ou erreur
  }
}
