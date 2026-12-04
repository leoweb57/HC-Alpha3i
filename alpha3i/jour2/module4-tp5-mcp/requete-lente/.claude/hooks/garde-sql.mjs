// Hook PreToolUse (Bash|PowerShell) : impose les règles de l'énoncé aux commandes sqlcmd.
// Code 2 : la commande est refusée, et la raison revient à Claude.
// Une liste de motifs arrête une erreur, pas une attaque : le vrai verrou est le compte SQL (voir le README).
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

// À régler : le nom de la base réservée à l'exercice.
const BASE = process.env.BASE_EXERCICE ?? 'NOM_DE_LA_BASE_DE_L_EXERCICE';

const entree = JSON.parse(readFileSync(0, 'utf8'));
const commande = entree.tool_input?.command ?? '';
if (!/\bsqlcmd\b/i.test(commande)) process.exit(0);

const refuser = (raison) => {
  process.stderr.write(`Commande sqlcmd refusée par le hook de l'exercice : ${raison}\n`);
  process.exit(2);
};

// Le SQL exécuté : celui de la commande, plus celui du fichier passé par -i.
const option = (lettre) => commande.match(new RegExp(`(?:^|\\s)-${lettre}\\s+("([^"]+)"|'([^']+)'|(\\S+))`));
const valeur = (m) => m && (m[2] ?? m[3] ?? m[4]);
let sql = commande;
const fichier = valeur(option('i'));
if (fichier) {
  const chemin = path.resolve(entree.cwd ?? process.cwd(), fichier);
  if (!existsSync(chemin)) refuser(`le fichier ${fichier} est introuvable : je ne peux pas vérifier ce qu'il exécute.`);
  sql += '\n' + readFileSync(chemin, 'utf8');
}
// Les commentaires ne comptent pas.
sql = sql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');

// 1. Cette base, et aucune autre.
const base = valeur(option('d'));
if (!base) refuser(`précise la base avec -d ${BASE}.`);
if (base.toLowerCase() !== BASE.toLowerCase()) refuser(`seule la base ${BASE} est permise, pas ${base}.`);
for (const m of sql.matchAll(/\bUSE\s+\[?([\w$#@-]+)\]?/gi)) {
  if (m[1].toLowerCase() !== BASE.toLowerCase()) refuser(`USE ${m[1]} : seule la base ${BASE} est permise.`);
}
if (/\b(RESTORE|BACKUP|ALTER|DROP|CREATE)\s+DATABASE\b/i.test(sql)) {
  refuser('aucune opération sur une base entière. La remise à zéro se fait à la main, par la personne.');
}

// 2. Les caches du serveur sont communs à toutes les bases.
if (/\bDBCC\s+(DROPCLEANBUFFERS|FREEPROCCACHE|FREESYSTEMCACHE|FREESESSIONCACHE)\b/i.test(sql)) {
  refuser('ne vide pas les caches : ils sont communs à tout le serveur. Mesure à chaud, trois exécutions.');
}

// 3. Les données ne changent pas. Les tables temporaires (#t) et les variables de table (@t) restent permises.
const ecritures = [
  [/\bINSERT\s+(?!(?:INTO\s+)?[#@])/i, 'INSERT'],
  [/\bUPDATE\s+(?!STATISTICS\b)(?![#@])/i, 'UPDATE'],
  [/\bDELETE\s+(?!(?:FROM\s+)?[#@])/i, 'DELETE'],
  [/\bMERGE\s+(?!(?:INTO\s+)?[#@])/i, 'MERGE'],
  [/\bTRUNCATE\s+TABLE\b/i, 'TRUNCATE'],
  [/\bDROP\s+TABLE\s+(?!IF\s+EXISTS\s+#)(?!#)/i, 'DROP TABLE'],
];
for (const [motif, nom] of ecritures) {
  if (motif.test(sql)) refuser(`${nom} sur les données : interdit, pour que le résultat reste comparable.`);
}

// 4. Les lignes d'articles ne s'affichent pas.
if (!option('o')) refuser('écris la sortie dans un fichier avec -o sorties/<nom>.txt, puis n’en extrais que les lignes de statistiques.');

process.exit(0);
