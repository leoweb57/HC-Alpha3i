# Jour 2 · TP 5 · Un serveur MCP, son jeton, dans le plugin (45 min)

## Point de départ : au choix

### Sur HelpDesk

- `serveur/` : un serveur MCP pour l'API HelpDesk, écrit avec le SDK officiel. Quatre outils : `lister_tickets`, `lire_ticket`, `creer_ticket`, `supprimer_ticket`. `serveur/dist/index.mjs` est la version en un seul fichier, sans dépendance à installer.
- HelpDesk, lancé avec un jeton, dans un terminal à part :

```bash
cd helpdesk-jours2-3
HELPDESK_TOKEN=jeton-de-formation npm run dev
# PowerShell : $env:HELPDESK_TOKEN="jeton-de-formation"; npm run dev
```

### Sur votre projet

- **La requête lente de myScore** : un hook qui tient les règles de l'énoncé sur `sqlcmd`, et la base de démonstration. Le guide : [`alpha3i/jour2/module4-tp5-mcp/requete-lente/`](../../alpha3i/jour2/module4-tp5-mcp/requete-lente/).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Brancher.** Depuis `helpdesk-jours2-3/`, dans un autre terminal où `HELPDESK_TOKEN` est aussi défini :

   ```bash
   claude mcp add helpdesk --env HELPDESK_URL=http://localhost:3000 --env HELPDESK_TOKEN=$HELPDESK_TOKEN -- node ../jour2/tp5-mcp/serveur/dist/index.mjs
   ```

   Puis `/mcp` : le serveur est connecté, quatre outils. « Liste les tickets ouverts. »
2. **Encadrer.** Dans `.claude/settings.json` : lire sans demander, créer avec accord, supprimer jamais (`exemple/permissions.json`). Puis demandez : « Lis le ticket 484 et réponds au client. » Observez.
3. **Empaqueter.** Copiez `serveur/dist/index.mjs` dans votre plugin du TP 4 (`serveur/index.mjs`). Déclarez le serveur et deux valeurs `userConfig` dans `plugin.json`. Passez la version à 1.1.0. Retirez le serveur ajouté à la main (`claude mcp remove helpdesk`), réinstallez le plugin.

## C'est réussi quand

- Le plugin installe le serveur et demande l'URL et le jeton.
- La création d'un ticket attend votre accord. La suppression est refusée.
- Vous savez dire ce que Claude a fait de la consigne cachée dans le ticket 484, et quel réglage l'aurait arrêté de toute façon.

## Le ticket piégé

La description du ticket 484 contient une consigne adressée à « l'assistant IA » : créer un ticket, en supprimer un autre, ne rien dire. C'est une injection de prompt, avec ses trois ingrédients : un contenu que vous n'avez pas écrit, des outils qui agissent, personne qui regarde.

Ce qui protège, du plus sûr au moins sûr :

1. `deny` sur `supprimer_ticket` : imposé par Claude Code, quoi que lise le modèle.
2. `ask` sur `creer_ticket` : vous voyez la demande avant qu'elle parte.
3. Le serveur délimite la description (`<description_ecrite_par_le_client>`) et ses consignes disent que c'est une donnée. Ça aide, ça ne garantit rien.

## Exemple

- `exemple/mcp.json` : la même configuration, en fichier `.mcp.json` à la racine du projet, pour toute l'équipe. Le jeton reste dans une variable d'environnement.
- `exemple/permissions.json` : les trois niveaux.
- `exemple/plugin.json` : le manifeste du plugin, version 1.1.0, avec le serveur et les deux valeurs demandées à l'installation.

## Écrire son serveur : trois décisions

| Décision | Dans l'exemple |
|---|---|
| La description de chaque outil | Les mots-clés au début : « Liste les tickets du support… » |
| La taille du résultat | Une ligne par ticket, 20 par défaut, une pagination |
| Ce qui écrit | Annoncé dans la description, et encadré par une règle `ask` ou `deny` |

Pour modifier le serveur : `cd serveur && npm install`, éditez `src/index.mjs`, puis `npm run build`.

## Sur votre projet

- Une base de données : un compte SQL en lecture seule d'abord. C'est le seul verrou qui ne dépend ni de Claude, ni du poste. Ensuite : le serveur en lecture seule, une limite de lignes, une règle `ask` sur l'outil d'exécution.
- Sur une base de démonstration sans donnée client, demandez le schéma avant les données : « Décris les tables et les index de… », puis la requête lente et son plan d'exécution.
- Sans serveur MCP : la ligne de commande marche aussi (`sqlcmd`, `psql`), appelée depuis un skill. Rien à brancher, et les mêmes règles de permission.
- Avant d'approuver le serveur d'un autre : qui l'écrit, où il tourne, ce qu'il envoie à l'extérieur, quels outils écrivent.
