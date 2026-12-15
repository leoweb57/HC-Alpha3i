// Workflow « audit-routes » : vérifie le contrôle d'accès de chaque route.
//
// En pratique, c'est Claude qui écrit ce script quand vous demandez
// « utilise un workflow pour… » ; vous le lisez, et vous le gardez avec la
// touche s dans /workflows. Ce fichier montre à quoi ressemble un script gardé,
// avec les fonctions que le runtime fournit.
//
// Lancer : /audit-routes, ou /audit-routes src/routes/admin pour un seul dossier.

// 1. Le bloc meta : en premier, et seulement des valeurs écrites en dur
//    (pas de variable, pas d'appel de fonction), sinon /audit-routes disparaît du menu.
export const meta = {
  name: 'audit-routes',
  description: 'Vérifie le contrôle d’accès de chaque route',
}

// 2. args : ce que vous passez au lancement (undefined si rien).
const dossier = typeof args === 'string' && args.trim() ? args.trim() : 'src/routes'
log(`Dossier audité : ${dossier}`)

// 3. Un agent qui rend du JSON : le schema impose la forme de sa réponse.
phase('Inventaire')
const liste = await agent(`Liste les fichiers .ts de ${dossier}/, chemins relatifs à la racine.`, {
  label: 'inventaire',
  schema: {
    type: 'object',
    required: ['fichiers'],
    properties: { fichiers: { type: 'array', items: { type: 'string' } } },
  },
})

// 4. pipeline : un agent par fichier, lancés en parallèle (16 à la fois au plus).
//    Les résultats restent dans la variable : ils n'entrent pas dans votre conversation.
phase('Audit')
const audits = await pipeline(liste.fichiers, (f) =>
  agent(
    `Audite ${f} : chaque route vérifie-t-elle l'identité et les droits de l'appelant ? ` +
      `Rends les routes sans contrôle, avec la ligne. Ne modifie rien.`,
    {
      label: f,
      schema: {
        type: 'object',
        required: ['fichier', 'constats'],
        properties: {
          fichier: { type: 'string' },
          constats: {
            type: 'array',
            items: {
              type: 'object',
              required: ['ligne', 'route', 'probleme'],
              properties: { ligne: { type: 'number' }, route: { type: 'string' }, probleme: { type: 'string' } },
            },
          },
        },
      },
    },
  ),
)

// Un agent arrêté ou en erreur rend null : on l'écarte.
const constats = audits.filter(Boolean).flatMap((a) => a.constats.map((c) => ({ fichier: a.fichier, ...c })))
log(`${constats.length} constats à vérifier`)

// 5. Une contre-vérification : un second agent, qui n'a pas vu le premier,
//    confirme ou écarte chaque constat. C'est le script qui l'impose.
phase('Vérification')
const verifies = await pipeline(constats, (c) =>
  agent(
    `Vérifie ce constat dans ${c.fichier}, ligne ${c.ligne} (${c.route}) : « ${c.probleme} ». ` +
      `Lis le code et le middleware appliqué. Le constat est-il exact ?`,
    {
      label: `${c.fichier}:${c.ligne}`,
      schema: {
        type: 'object',
        required: ['exact', 'raison'],
        properties: { exact: { type: 'boolean' }, raison: { type: 'string' } },
      },
    },
  ).then((v) => (v && v.exact ? { ...c, raison: v.raison } : null)),
)

// 6. Ce que le script retourne est la seule chose que Claude reçoit.
return verifies.filter(Boolean)
