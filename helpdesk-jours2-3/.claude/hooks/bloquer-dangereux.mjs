// Hook PreToolUse (Bash|PowerShell) : refuse quelques commandes destructrices.
// Code 2 : la commande est bloquée, et le message d'erreur revient à Claude.
// Une liste de motifs arrête une erreur, pas une attaque : ce n'est pas une frontière de sécurité.
import { readFileSync } from 'node:fs';

const entree = JSON.parse(readFileSync(0, 'utf8'));
const commande = entree.tool_input?.command ?? '';

const INTERDITS = [
  { motif: /\brm\s+(-[a-z]*r[a-z]*f|-[a-z]*f[a-z]*r|-r\s+-f|-f\s+-r)\b/i, raison: 'rm -rf supprime sans retour possible' },
  { motif: /\bRemove-Item\b[^|;]*-Recurse/i, raison: 'Remove-Item -Recurse supprime sans retour possible' },
  { motif: /\bgit\s+push\b[^|;]*(--force\b|--force-with-lease\b|\s-f\b)/i, raison: 'un push forcé réécrit l’historique des autres' },
  { motif: /\bgit\s+reset\s+--hard\b/i, raison: 'git reset --hard jette les modifications non commitées' },
  { motif: /\bgit\s+clean\s+-[a-z]*f/i, raison: 'git clean -f supprime les fichiers non suivis' },
];

for (const { motif, raison } of INTERDITS) {
  if (motif.test(commande)) {
    process.stderr.write(
      `Commande refusée par le hook de l'équipe : ${raison}. ` +
        'Propose une autre façon de faire, ou demande à la personne de lancer la commande elle-même.\n',
    );
    process.exit(2);
  }
}
process.exit(0);
