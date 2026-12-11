// Hook PreToolUse : au lieu de bloquer (code 2), il répond en JSON sur stdout,
// avec un code 0, pour demander VOTRE accord.
import { readFileSync } from 'node:fs';

// La commande que Claude veut lancer, envoyée par Claude Code.
const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const commande = tool_input?.command ?? '';

if (/\bmain\b/.test(commande)) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',      // obligatoire : l'événement concerné
      // Quatre décisions possibles :
      //   "allow" → passe sans demander (les règles deny s'appliquent quand même)
      //   "deny"  → refusé ; la raison est envoyée à Claude
      //   "ask"   → la fenêtre d'accord s'ouvre ; la raison vous est affichée
      //   "defer" → le hook ne décide pas, les règles habituelles s'appliquent
      permissionDecision: 'ask',
      permissionDecisionReason: 'Push sur main : à confirmer',
      // Facultatif : un texte ajouté au contexte de Claude avec le résultat.
      // additionalContext: 'Rappel : on ne pousse sur main qu’après la revue.',
      // Facultatif : remplace l'appel (tous les champs, pas seulement le modifié).
      // updatedInput: { command: commande.replace('main', 'ma-branche') },
    },
  }));
}
// Sinon : pas de réponse, l'appel suit son cours.
process.exit(0);
