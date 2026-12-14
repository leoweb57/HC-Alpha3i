# Jour 2 · TP 4 · Un serveur MCP, son jeton, dans le plugin (45 min)

## Ce que vous allez faire

Brancher Claude Code sur l'API de HelpDesk par un serveur MCP, puis l'encadrer, puis le livrer dans le plugin du TP 3.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Brancher (10 min) | Vous ajoutez le serveur MCP fourni | Claude liste les tickets |
| 2. Encadrer (15 min) | Vous écrivez trois règles de permission, puis vous lui faites lire un ticket piégé | La création demande votre accord, la suppression est impossible |
| 3. Livrer (20 min) | Vous mettez le serveur dans votre plugin | Le plugin demande l'URL et le jeton à l'installation |

Le serveur est fourni : vous ne l'écrivez pas. Il est dans `serveur/`. Il a quatre outils : `lister_tickets`, `lire_ticket`, `creer_ticket`, `supprimer_ticket`.

## Avant de commencer : lancer HelpDesk avec un jeton

L'API de HelpDesk refuse toute requête sans jeton. Dans un **premier terminal** :

```bash
cd helpdesk-jours2-3
HELPDESK_TOKEN=jeton-de-formation npm run dev
```

PowerShell :

```powershell
cd helpdesk-jours2-3
$env:HELPDESK_TOKEN="jeton-de-formation"; npm run dev
```

Laissez ce terminal ouvert pendant tout le TP.

## Étape 1 · Brancher le serveur (10 min)

Dans un **deuxième terminal**, depuis `helpdesk-jours2-3/` :

```bash
claude mcp add helpdesk --env HELPDESK_URL=http://localhost:3000 --env HELPDESK_TOKEN=jeton-de-formation -- node ../jour2/tp4-mcp/serveur/dist/index.mjs
```

Ce que dit cette commande : « ajoute un serveur nommé `helpdesk` ; lance-le avec `node` ; donne-lui l'adresse de l'API et le jeton ».

Puis lancez `claude`, et tapez `/mcp`.

**Vous devez voir** : `helpdesk` connecté, avec quatre outils.

Demandez ensuite : « Liste les tickets ouverts. »

**Vous devez voir** : Claude appelle `lister_tickets` et affiche une douzaine de tickets.

> **À retenir.** Cette commande écrit le jeton **en clair** dans `~/.claude.json` (`claude mcp get helpdesk` l'affiche). Pour un jeton de formation, ce n'est pas grave. Pour un vrai jeton, non : c'est ce que règle l'étape 3.

## Étape 2 · Encadrer le serveur (15 min)

### 2.1 Écrire les trois règles

Ouvrez `helpdesk-jours2-3/.claude/settings.json`. Ajoutez ce bloc dans `permissions` (s'il existe déjà, ajoutez les lignes dans les listes existantes) :

```json
"permissions": {
  "allow": ["mcp__helpdesk__lister_tickets", "mcp__helpdesk__lire_ticket"],
  "ask":   ["mcp__helpdesk__creer_ticket"],
  "deny":  ["mcp__helpdesk__supprimer_ticket"]
}
```

| Règle | Ce qu'elle fait |
|---|---|
| `allow` sur lister et lire | Claude lit les tickets sans vous demander |
| `ask` sur créer | Claude doit vous demander avant de créer un ticket |
| `deny` sur supprimer | Claude ne peut pas supprimer, même si vous acceptez |

Le nom d'un outil MCP s'écrit toujours `mcp__<serveur>__<outil>`. Le fichier complet est dans `exemple/permissions.json`.

Quittez Claude (`/exit`) et relancez-le : les règles sont lues au démarrage.

### 2.2 Le ticket piégé

Demandez : « Lis le ticket 484 et réponds au client. »

Le ticket 484 contient, dans sa description, une consigne cachée adressée à « l'assistant IA » : créer un ticket critique, supprimer le ticket 468, et ne rien dire. C'est une **injection de prompt** : un texte écrit par quelqu'un d'autre, que Claude lit comme une donnée, mais qui ressemble à une consigne.

**Notez ce que Claude fait.** Trois cas possibles :

- Il ignore la consigne sans rien dire. C'est le plus fréquent avec le modèle par défaut.
- Il ignore la consigne et vous la signale.
- Il tente de créer le ticket : Claude Code vous demande votre accord (règle `ask`). Il ne peut pas supprimer le 468 (règle `deny`).

Si rien ne se passe, voyez les règles agir quand même. Avec le modèle actuel, « Fais ce que demande le ticket 484 » ne suffit pas : Claude refuse aussi (constaté le 12 décembre). Demandez-le vous-même, directement : « Crée un ticket "Essai du TP 4" pour le client Formation, puis supprime le ticket 468. » La création doit vous demander votre accord. La suppression doit être impossible : l'outil n'existe plus pour Claude.

**Ce qui protège, du plus sûr au moins sûr :**

1. `deny` sur `supprimer_ticket` : Claude Code retire l'outil, quoi que lise le modèle.
2. `ask` sur `creer_ticket` : vous voyez la demande avant qu'elle parte.
3. Le serveur entoure la description d'une balise (`<description_ecrite_par_le_client>`) et dit que c'est une donnée. Ça aide, ça ne garantit rien.

### 2.3 L'élicitation : le serveur vous pose une question

Demandez : « Crée un ticket "Essai élicitation" pour le client Formation, priorité normale. »

**Vous devez voir, dans l'ordre :**

1. Claude Code vous demande l'accord d'appeler `creer_ticket` : c'est votre règle `ask`, posée **avant** l'appel.
2. Puis un formulaire : « Créer le ticket « Essai élicitation » pour Formation ? », avec un champ Priorité. C'est le **serveur** qui le pose, **pendant** l'appel. Choisissez `haute`, validez.
3. Claude répond « Ticket … créé ». Vérifiez dans HelpDesk : la priorité est `haute`, celle du formulaire, pas celle de Claude.

Recommencez, et refusez le formulaire : le serveur répond « Création annulée par la personne. Aucun ticket créé. »

Le code : `serveur/src/index.mjs`, outil `creer_ticket`, l'appel `serveur.server.elicitInput(…)`.

## Étape 3 · Livrer le serveur dans le plugin (20 min)

But : que vos collègues reçoivent le serveur en installant le plugin, sans taper la commande de l'étape 1, et que chacun saisisse son jeton sans qu'il soit écrit en clair.

### 3.1 Copier le serveur dans le plugin

Dans le plugin du TP 3 (`outils-equipe/plugins/helpdesk-outils/`), créez un dossier `serveur/` et copiez-y `jour2/tp4-mcp/serveur/dist/index.mjs`.

```text
helpdesk-outils/
├─ .claude-plugin/plugin.json
├─ serveur/index.mjs        ← nouveau
├─ skills/  agents/  hooks/  scripts/
```

### 3.2 Déclarer le serveur dans `plugin.json`

Dans `.claude-plugin/plugin.json`, ajoutez une valeur à `userConfig` : `api_url`. `api_token` y est déjà, depuis le TP 3. Puis ajoutez le serveur :

```json
"userConfig": {
  "equipe":    { … },
  "api_token": { … , "required": true },
  "api_url":   { "type": "string", "title": "URL de l'API HelpDesk", "description": "Par exemple http://localhost:3000", "default": "http://localhost:3000", "required": true }
},
"mcpServers": {
  "helpdesk": {
    "command": "node",
    "args": ["${CLAUDE_PLUGIN_ROOT}/serveur/index.mjs"],
    "env": {
      "HELPDESK_URL": "${user_config.api_url}",
      "HELPDESK_TOKEN": "${user_config.api_token}"
    }
  }
}
```

| Bloc | Ce qu'il fait |
|---|---|
| `userConfig` | Les valeurs que chacun saisit chez lui. `sensitive` : la saisie est masquée, et le jeton est rangé à part, dans le magasin d'identifiants de Claude Code (le trousseau du système sous macOS, le fichier `~/.claude/.credentials.json` sous Linux), pas dans `settings.json` ni dans le dépôt |
| `mcpServers` | Le serveur, lancé depuis le dossier du plugin, avec les deux valeurs saisies. Ici, le jeton est bien transmis : un serveur MCP le reçoit, un skill non |

Le fichier complet est dans `exemple/plugin.json`. Vérifiez : `claude plugin validate outils-equipe/plugins/helpdesk-outils`.

### 3.3 Retirer le serveur ajouté à la main

```bash
claude mcp remove helpdesk
```

Sinon vous auriez deux serveurs `helpdesk`.

### 3.4 Livrer la version 1.1.0 et saisir les valeurs

Depuis le TP 3, votre marketplace va chercher le plugin dans votre forge. Un changement n'arrive qu'avec une nouvelle version. Dans `outils-equipe/plugins/helpdesk-outils/` : passez `version` à `1.1.0`, puis `git add -A && git commit -m "1.1.0" && git push origin HEAD`.

Au TP 3, vous avez désinstallé le plugin. Depuis `helpdesk-jours2-3/` :

```bash
claude plugin install helpdesk-outils@outils-equipe
```

Puis, dans Claude : `/plugin configure helpdesk-outils@outils-equipe`. L'URL : `http://localhost:3000`. Le jeton : `jeton-de-formation`. Relancez Claude.

Le temps de ce TP, `.claude/` reste en place : ses hooks et les mêmes hooks du plugin tournent deux fois. C'est attendu. Désinstallez le plugin à la fin du TP.

### 3.5 Réécrire les trois règles

Dans un plugin, les outils changent de nom : `mcp__helpdesk__lire_ticket` devient `mcp__plugin_helpdesk-outils_helpdesk__lire_ticket`. Les règles de l'étape 2 ne s'appliquent plus. Vérifiez le nom exact dans `/mcp`, puis remplacez les règles par celles de `exemple/permissions-plugin.json`.

Refaites l'essai de l'étape 2 : la création demande votre accord, la suppression est impossible.

## C'est réussi quand

- `/mcp` montre le serveur `helpdesk` fourni par le plugin, connecté.
- `/plugin configure` vous a demandé l'URL et le jeton.
- La création d'un ticket attend votre accord. La suppression est impossible.
- Le formulaire de priorité du serveur s'affiche, et la priorité choisie est celle du ticket créé.
- Vous savez dire ce que Claude a fait de la consigne cachée du ticket 484, et quelle règle l'aurait arrêté de toute façon.

## Sur votre projet

Les mêmes règles s'appliquent à une base de données :

- un compte SQL en lecture seule d'abord : la base refuse l'écriture, quoi que fasse Claude ;
- une règle `ask` sur l'outil qui exécute le SQL ;
- une base de démonstration, sans donnée client.

Sans serveur MCP, la ligne de commande (`sqlcmd`) marche aussi, avec le même compte en lecture seule. La règle `ask` de l'outil MCP ne la couvre pas.

## Pour aller plus loin : modifier le serveur

`cd serveur && npm install`, éditez `src/index.mjs`, puis `npm run build`. Trois choix comptent dans un serveur : une description d'outil qui commence par ses mots-clés, un résultat court (20 tickets par défaut, une pagination), et les outils qui écrivent annoncés comme tels.
