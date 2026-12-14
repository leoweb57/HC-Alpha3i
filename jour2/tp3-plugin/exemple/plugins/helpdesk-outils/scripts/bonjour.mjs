// Hook SessionStart : prouve que le plugin reçoit ses paramètres, sans afficher le jeton.
import { appendFileSync } from "node:fs";
import { join } from "node:path";

const equipe = process.env.CLAUDE_PLUGIN_OPTION_EQUIPE ?? "(absente)";
const jeton = process.env.CLAUDE_PLUGIN_OPTION_API_TOKEN ?? "";
const donnees = process.env.CLAUDE_PLUGIN_DATA;

const ligne = `${new Date().toISOString()} · équipe ${equipe} · jeton ${jeton ? `reçu, ${jeton.length} caractères` : "absent"}`;
appendFileSync(join(donnees, "journal.txt"), ligne + "\n");

// Ce qui sort sur stdout entre dans le contexte de Claude.
console.log(`Plugin helpdesk-outils : ${ligne}`);
