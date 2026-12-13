# Jour 1 · TP 7 · Vérifier l'interface avec Playwright (10 min)

## Ce que vous allez faire

Lancer HelpDesk, brancher le serveur MCP Playwright, puis demander à Claude de manipuler l'interface dans un navigateur.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Lancer HelpDesk | `npm run dev` dans `helpdesk/` | L'interface s'ouvre sur http://localhost:3000 |
| 2. Brancher Playwright | `claude mcp add`, puis `/mcp` | Le serveur `playwright` est connecté |
| 3. Demander une action | Créer un ticket critique depuis l'interface | Claude pilote le navigateur |
| 4. Vérifier | Recharger la page vous-même | Le ticket est là, avec le bon badge |

Il faut Node sur le poste. Le premier lancement de Playwright télécharge le paquet : comptez une minute de plus.

## Étape 1 · Lancer HelpDesk

Dans un premier terminal (Git Bash) :

```bash
cd helpdesk
npm install
npm run dev
```

**Vous devez voir** : le serveur démarre. Ouvrez http://localhost:3000 dans votre navigateur : la liste des tickets s'affiche.

Laissez ce terminal ouvert. La base est en mémoire : elle repart de zéro à chaque redémarrage du serveur.

## Étape 2 · Brancher Playwright

Dans un second terminal, toujours dans `helpdesk/` :

```bash
claude mcp add playwright -- npx -y @playwright/mcp@latest
claude
```

Dans Claude, tapez `/mcp`.

**Vous devez voir** : `playwright` dans la liste, connecté.

## Étape 3 · Demander une action

Passez en mode manuel (**Maj+Tab**) pour voir chaque demande de permission du navigateur, puis :

```text
Ouvre http://localhost:3000, crée un ticket de priorité critique
(titre « Écran figé », client « Démo »), puis retrouve-le dans la liste
et vérifie que son badge de priorité est correct.
```

**Vous devez voir** : Claude ouvre un navigateur, remplit le formulaire, clique sur « Créer le ticket », puis lit la liste et rend un verdict sur le badge.

## Étape 4 · Vérifier

Rechargez http://localhost:3000 dans votre propre navigateur.

**Vous devez voir** : le ticket « Écran figé » en fin de liste (bouton « Page suivante »), avec le badge `critique`.

Puis tapez `/context` dans Claude : les pages et les captures renvoyées par le serveur pèsent dans le contexte.

## C'est réussi quand

- HelpDesk tourne en local.
- `/mcp` montre `playwright` connecté.
- Le ticket créé par Claude apparaît dans votre navigateur.

## Pour aller plus loin

- Le serveur reste installé : il sert mardi, à l'étape `--ui` du TP 2.
- Pour le partager avec l'équipe : `claude mcp add -s project …` l'écrit dans `.mcp.json`, à commiter. Voir [`module7-mcp/76-brancher-un-serveur/`](../module7-mcp/76-brancher-un-serveur/).
