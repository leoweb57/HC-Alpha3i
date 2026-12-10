# Jour 2 · TP 4 · Le plugin de l'équipe (45 min)

## Ce que vous allez faire

Transformer le dossier `.claude/` de HelpDesk en plugin, l'essayer sur votre poste, puis le publier pour que votre voisin l'installe.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Convertir (15 min) | Vous rangez skills, agent, hooks et scripts dans un dossier de plugin | `claude plugin validate` passe |
| 2. Essayer (10 min) | Vous lancez Claude avec le plugin | `/helpdesk-outils:verifier` marche |
| 3. Publier (20 min) | Vous mettez le plugin dans un marketplace, sur un dépôt Git | Votre voisin l'installe en deux commandes, puis reçoit une mise à jour |

Aujourd'hui, `helpdesk-jours2-3/.claude/` contient un skill, un sous-agent, des hooks et leurs scripts. Ils ne servent qu'à ceux qui ont cloné ce dépôt. Le plugin les rend installables partout.

## Étape 1 · Convertir (15 min)

Tout se passe depuis la **racine du dépôt**. Le plugin s'appelle `helpdesk-outils` et se crée à côté de `helpdesk-jours2-3/`, pas dedans.

### 1.1 Créer les dossiers et copier

```bash
mkdir -p helpdesk-outils/.claude-plugin helpdesk-outils/hooks helpdesk-outils/scripts
cp -r helpdesk-jours2-3/.claude/skills helpdesk-outils/
cp -r helpdesk-jours2-3/.claude/agents helpdesk-outils/
cp helpdesk-jours2-3/.claude/hooks/*.mjs helpdesk-outils/scripts/
```

Les skills copiés sont les vôtres : `/verifier` enrichi au TP 2, et celui du TP 3.

Faites ces copies vous-même, dans le terminal. Si vous les demandez à Claude, Claude Code peut les bloquer : il protège les fichiers de `.claude/hooks/`.

### 1.2 Le manifeste

Créez `helpdesk-outils/.claude-plugin/plugin.json` :

```json
{
  "name": "helpdesk-outils",
  "description": "Vérification, documentation, refactorisation et relecture pour HelpDesk",
  "version": "1.0.0",
  "author": { "name": "Équipe support" }
}
```

`name` donne le préfixe des commandes : `/helpdesk-outils:verifier`.

### 1.3 Les hooks

Créez `helpdesk-outils/hooks/hooks.json`. Reprenez le bloc `"hooks"` de `helpdesk-jours2-3/.claude/settings.json`, et changez le chemin des scripts :

| Dans `.claude/settings.json` | Dans `hooks/hooks.json` |
|---|---|
| `${CLAUDE_PROJECT_DIR}/.claude/hooks/formater.mjs` | `${CLAUDE_PLUGIN_ROOT}/scripts/formater.mjs` |

`${CLAUDE_PLUGIN_ROOT}` : le dossier où le plugin est installé. Il change d'un poste à l'autre.

Le fichier commence par la clé `"hooks"` :

```json
{
  "hooks": {
    "PostToolUse": [
      { "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "node", "args": ["${CLAUDE_PLUGIN_ROOT}/scripts/formater.mjs"] }] }
    ]
  }
}
```

Ajoutez de même `PreToolUse` (`bloquer-dangereux.mjs`) et `Stop` (`tests-avant-fin.mjs`, avec `"timeout": 120`). Le fichier complet : `exemple/plugins/helpdesk-outils/hooks/hooks.json`.

### 1.4 Valider

```bash
claude plugin validate ./helpdesk-outils
```

**Vous devez voir** : `Validation passed`.

Une croix rouge sur `LICENSE` ou un avertissement sur l'icône peuvent s'afficher avant. Ce sont les règles de l'annuaire public des plugins : ignorez-les. Seule compte la ligne `Validation passed`.

Résultat attendu :

```text
helpdesk-outils/
├─ .claude-plugin/plugin.json
├─ skills/verifier/  skills/<votre skill du TP 3>/
├─ agents/relecteur.md
├─ hooks/hooks.json
└─ scripts/formater.mjs  bloquer-dangereux.mjs  tests-avant-fin.mjs
```

## Étape 2 · Essayer (10 min)

### 2.1 Mettre `.claude/` de côté

Si `.claude/` reste en place, tout existe en double : `/verifier` et `/helpdesk-outils:verifier`, et chaque hook s'exécute deux fois. Le temps de l'essai, renommez-le :

```bash
cd helpdesk-jours2-3
mv .claude .claude-de-cote
```

### 2.2 Lancer Claude avec le plugin

```bash
claude --plugin-dir ../helpdesk-outils
```

`--plugin-dir` charge le plugin pour cette session, sans rien installer.

Tapez `/plugin`, onglet **Errors**. **Vous devez voir** : aucune erreur.

Tapez `/helpdesk-outils:verifier`. **Vous devez voir** : la même vérification qu'au TP 2.

Après une modification du plugin : `/reload-plugins`, sans quitter Claude.

### 2.3 Remettre `.claude/` en place

Quittez Claude (`/exit`), puis :

```bash
mv .claude-de-cote .claude
```

Les TP suivants en ont besoin.

## Étape 3 · Publier (20 min)

Un marketplace est un dépôt Git qui liste des plugins. Votre voisin l'ajoute une fois, puis installe ce qu'il veut.

### 3.1 Le dépôt du marketplace

Hors de ce dépôt, créez un dossier `outils-equipe/` :

```text
outils-equipe/
├─ .claude-plugin/marketplace.json
└─ plugins/helpdesk-outils/      ← copie de votre plugin
```

`.claude-plugin/marketplace.json` :

```json
{
  "name": "outils-equipe",
  "owner": { "name": "Équipe support" },
  "plugins": [
    { "name": "helpdesk-outils", "source": "./plugins/helpdesk-outils",
      "description": "Vérification, documentation, refactorisation et relecture pour HelpDesk" }
  ]
}
```

| Champ | Ce qu'il fait |
|---|---|
| `name` | Le nom du marketplace : `outils-equipe` |
| `plugins[].name` | Le nom du plugin. Le même que dans `plugin.json` |
| `source` | Où est le plugin, depuis la racine du marketplace |

Validez : `claude plugin validate ./outils-equipe`. Puis `git init`, un commit, et poussez sur un dépôt que votre voisin peut lire (GitHub, votre GitLab).

### 3.2 Votre voisin installe

```bash
claude plugin marketplace add <URL du dépôt, terminée par .git>
claude plugin install helpdesk-outils@outils-equipe
```

`helpdesk-outils@outils-equipe` : le plugin, puis le marketplace.

**Vous devez voir**, chez lui : `/helpdesk-outils:verifier` dans la liste des commandes.

Pas de dépôt partagé ? Un dossier suffit pour l'essai : `claude plugin marketplace add ./outils-equipe`.

### 3.3 Une mise à jour

Chez vous : passez `version` à `1.0.1` dans `plugin.json`, commitez, poussez.

Chez votre voisin :

```bash
claude plugin marketplace update outils-equipe
claude plugin update helpdesk-outils@outils-equipe
```

**Vous devez voir** : « updated from 1.0.0 to 1.0.1 ». Si la version n'a pas changé, il ne reçoit rien.

## C'est réussi quand

- `claude plugin validate` passe sur le plugin et sur le marketplace.
- Votre voisin installe le plugin en deux commandes et lance `/helpdesk-outils:verifier`.
- Il reçoit votre mise à jour.

## Exemple

`exemple/` est un marketplace complet : `.claude-plugin/marketplace.json` et `plugins/helpdesk-outils/`. Pour l'essayer sans rien publier, depuis `helpdesk-jours2-3/` (avec `.claude/` mis de côté) :

```bash
claude --plugin-dir ../jour2/tp4-plugin/exemple/plugins/helpdesk-outils
```

## Les pièges de la conversion

| Piège | Symptôme |
|---|---|
| Un composant rangé dans `.claude-plugin/` | Il n'est pas chargé, sans erreur |
| Un `CLAUDE.md` à la racine du plugin | Il n'est pas lu. Les consignes vont dans un skill, ou un hook `SessionStart` qui les injecte |
| Les hooks laissés dans `.claude/settings.json` | Chaque hook s'exécute deux fois |
| Les skills laissés dans `.claude/skills/` | Deux commandes : `/verifier` et `/helpdesk-outils:verifier` |
| `hooks.json` sans la clé `"hooks"` en tête | Le fichier ne se charge pas |
| `${CLAUDE_PLUGIN_ROOT}` sans `/scripts` | Les hooks pointent vers un fichier absent |
| Le nom de l'entrée du marketplace diffère de celui du manifeste | Les skills changent de préfixe |
| La version n'a pas changé | Vos collègues ne reçoivent rien |

## Sur votre projet

Le plugin de l'équipe : une skill de portage, deux hooks, publiés sur votre GitLab et installés sur un poste neuf. Le guide : [`alpha3i/jour2/module3-tp4-plugin/plugin-equipe.md`](../../alpha3i/jour2/module3-tp4-plugin/plugin-equipe.md). Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- Un plugin par périmètre : les outils d'un produit, ou la charte commune à tous. Pas un plugin fourre-tout.
- Sur une forge interne (GitLab, Gitea, Bitbucket) : l'URL complète du dépôt, terminée par `.git`. Claude Code lance `git` avec les identifiants du poste : clé SSH chargée, ou gestionnaire d'identifiants renseigné.
- Pour toute une équipe : `claude plugin marketplace add <URL> --scope project` écrit le marketplace dans `.claude/settings.json`, que vous commitez.
- Le poste neuf doit avoir Node (les hooks sont en `.mjs`) et Git.
- Avant d'installer le plugin d'un autre : lisez `hooks/hooks.json`, `.mcp.json` et `bin/`. Un plugin exécute du code avec vos droits.
