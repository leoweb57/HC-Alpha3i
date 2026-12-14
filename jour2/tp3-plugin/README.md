# Jour 2 · TP 3 · Le plugin de l'équipe (45 min)

## Ce que vous allez faire

Faire un plugin avec les outils écrits ce matin, le publier dans un marketplace sur votre poste, l'installer, puis lui passer des paramètres. Tout en local : pas de compte Git.

| Étape | Ce que vous faites |
|---|---|
| 1. Créer le plugin (12 min) | Le dossier, le manifeste, les skills, l'agent, les hooks |
| 2. L'essayer (5 min) | Le charger pour une session, sans l'installer |
| 3. Le marketplace (8 min) | Un marketplace local, puis l'installation |
| 4. Les paramètres (12 min) | Un nom d'équipe et un jeton, lus par un skill et par un hook |
| 5. Modifier, puis ranger (8 min) | Une modification sans changer de version, puis la désinstallation |

Pour chaque étape : le besoin, pourquoi, les pièges. Les commandes et les formats sont dans les slides du module 3. À la fin, une grille à cocher, puis la solution.

## Le plugin à construire

```text
outils-equipe/                        le marketplace, à la racine du dépôt
├─ .claude-plugin/marketplace.json
└─ plugins/helpdesk-outils/           le plugin
   ├─ .claude-plugin/plugin.json      le manifeste
   ├─ skills/verifier/                du TP 2
   ├─ skills/refactorer/              du TP 2 bis, avec son hook
   ├─ skills/documenter/              du TP 2 bis
   ├─ skills/parametres/              nouveau, étape 4
   ├─ agents/relecteur.md             de lundi
   ├─ hooks/hooks.json                les hooks de settings.json
   └─ scripts/                        les scripts des hooks
```

Tout vient de `helpdesk-jours2-3/.claude/`. Un TP de ce matin n'est pas fini ? Prenez sa solution : `jour2/tp2-verifier-complet/exemple/` et `jour2/tp2bis-skills-doc-refacto/exemple/`.

## Étape 1 · Créer le plugin (12 min)

**Le besoin.** Les skills de ce matin ne servent qu'à ceux qui ont cloné HelpDesk. Un deuxième projet les veut aussi.

**Pourquoi un plugin.** Copier `.claude/` d'un dépôt à l'autre, c'est des copies qui divergent. Le plugin est un seul dossier, versionné, que chacun installe.

**À vous.** Depuis la racine du dépôt :

- Créez `outils-equipe/plugins/helpdesk-outils/` et son manifeste. Un nom, une description, une version `1.0.0`, un auteur.
- Copiez les skills et l'agent. Copiez les scripts de `.claude/hooks/` dans `scripts/`. Faites les copies vous-même, dans le terminal : Claude Code protège les fichiers de `.claude/hooks/`.
- Écrivez `hooks/hooks.json` à partir du bloc `"hooks"` de `helpdesk-jours2-3/.claude/settings.json`.
- Corrigez les chemins (voir les pièges).
- Vérifiez : `claude plugin validate outils-equipe/plugins/helpdesk-outils`.

**Les pièges.**

- **Le manifeste seul dans `.claude-plugin/`.** Un skill ou un hook rangé dedans n'est pas chargé, sans erreur.
- **La clé `"hooks"` en tête de `hooks.json`.** Sans elle, le fichier ne se charge pas.
- **Les chemins des hooks.** `${CLAUDE_PROJECT_DIR}/.claude/hooks/…` n'existe pas dans le plugin. Le plugin ne sait pas où il sera installé : `${CLAUDE_PLUGIN_ROOT}/scripts/…`.
- **Le hook de `/refactorer`.** Lui aussi pointe vers `${CLAUDE_PROJECT_DIR}/.claude/skills/…`. Laissé tel quel, il ne trouve pas son script, et un test existant se modifie **sans aucun message**. Écrivez `${CLAUDE_PLUGIN_ROOT}/skills/refactorer/scripts/proteger-tests.mjs`.
- **`${CLAUDE_SKILL_DIR}` dans le corps des skills.** Il marche aussi dans un plugin : ne le changez pas.
- **Une croix rouge sur `LICENSE` ou `README`.** Ce sont les règles de l'annuaire public des plugins : ignorez-les. Seule compte la ligne `Validation passed`.

## Étape 2 · L'essayer (5 min)

**Le besoin.** Voir le plugin marcher avant de le publier.

**Pourquoi `--plugin-dir`.** Il charge le plugin pour une seule session, sans rien installer. Après une modification : `/reload-plugins`.

**À vous.**

- Mettez `.claude/` de côté : `cd helpdesk-jours2-3 && mv .claude .claude-de-cote`.
- Lancez Claude avec le plugin.
- Dans `/plugin`, onglet **Errors** : rien.
- Lancez `/helpdesk-outils:verifier`.

**Les pièges.**

- **`.claude/` laissé en place.** Tout existe en double : `/verifier` et `/helpdesk-outils:verifier`, et chaque hook s'exécute deux fois.
- **Le préfixe.** Dans un plugin, un skill s'appelle `/<plugin>:<skill>`. `/verifier` seul n'existe plus.

Gardez `.claude/` de côté jusqu'à l'étape 5.

## Étape 3 · Le marketplace (8 min)

**Le besoin.** Que votre voisin installe le plugin en deux commandes, puis reçoive vos mises à jour.

**Pourquoi un marketplace local.** En équipe, le marketplace est un dépôt Git. Ici, un dossier suffit : mêmes fichiers, mêmes commandes, sans compte.

**À vous.**

- Écrivez `outils-equipe/.claude-plugin/marketplace.json` : un nom (`outils-equipe`), un propriétaire, et votre plugin.
- Validez le marketplace.
- Ajoutez-le, depuis `helpdesk-jours2-3/` : `claude plugin marketplace add ../outils-equipe`.
- Installez `helpdesk-outils@outils-equipe`.
- Lancez Claude, **sans** `--plugin-dir`, puis `/helpdesk-outils:verifier`.

**Les pièges.**

- **Le nom.** `plugins[].name` dans le marketplace et `name` dans `plugin.json` : le même. Sinon les skills changent de préfixe.
- **`source`.** Le chemin du plugin depuis la racine du marketplace : `./plugins/helpdesk-outils`.
- **`--plugin-dir` et le plugin installé en même temps.** Le premier remplace le second, sans prévenir.

## Étape 4 · Les paramètres (12 min)

**Le besoin.** Chaque collègue a son équipe et son jeton pour l'API HelpDesk. Le plugin doit les connaître, sans que le jeton soit écrit dans le dépôt.

**Pourquoi `userConfig`.** Le plugin déclare les valeurs qu'il attend. Chacun les saisit chez lui. Un jeton déclaré `sensitive` est rangé à part, dans le magasin d'identifiants de Claude Code.

**À vous.**

1. Dans `plugin.json`, déclarez deux valeurs : `equipe` (texte, défaut `Support`) et `api_token` (texte, `sensitive`).
2. Un skill `/helpdesk-outils:parametres` qui affiche un tableau : l'équipe, le jeton, et les deux dossiers du plugin (`${CLAUDE_PLUGIN_ROOT}` et `${CLAUDE_PLUGIN_DATA}`). Les valeurs s'écrivent `${user_config.<clé>}`.
3. Un hook `SessionStart`, avec un script `scripts/bonjour.mjs` à demander à Claude. Le script lit l'équipe et le jeton dans ses variables d'environnement. Il ajoute une ligne à `journal.txt`, dans le dossier de données du plugin : la date, l'équipe, et la **longueur** du jeton, jamais sa valeur. Il affiche la même ligne.
4. Donnez vos valeurs dans Claude : `/plugin configure helpdesk-outils@outils-equipe`. Équipe : la vôtre. Jeton : `jeton-de-formation`. Ou, depuis le terminal :

   ```bash
   echo '{"equipe":"Support N2","api_token":"jeton-de-formation"}' | claude plugin configure helpdesk-outils@outils-equipe --values-stdin
   ```

5. Relancez Claude, puis lancez `/helpdesk-outils:parametres`. Demandez aussi : « Qu'est-ce que le plugin t'a dit au démarrage ? »
6. Ouvrez `journal.txt`, dans le dossier de données que le skill affiche.

**Ce que vous devez voir.**

| Où | L'équipe | Le jeton |
|---|---|---|
| Le skill `parametres` | Votre équipe | `[sensitive option 'api_token' not available in skill content]` |
| Le hook, `journal.txt` | Votre équipe | « reçu, 18 caractères » |
| `~/.claude/settings.json`, `pluginConfigs` | En clair | Absent |

**Les pièges.**

- **Un jeton n'entre jamais dans le texte d'un skill.** Claude Code y met un emplacement vide. Seuls les hooks, les serveurs MCP et les serveurs de langage le reçoivent.
- **Le nom de la variable.** Dans un hook : `CLAUDE_PLUGIN_OPTION_` suivi de la clé en majuscules, donc `CLAUDE_PLUGIN_OPTION_API_TOKEN`.
- **La valeur par défaut.** Le skill affiche `Support` tant que rien n'est saisi. Le hook, lui, ne la reçoit pas : sa variable est absente.
- **Où écrire.** Le journal va dans le dossier de données (`CLAUDE_PLUGIN_DATA`), jamais dans le dossier du plugin.
- **`claude plugin install` ne demande rien.** Il signale les valeurs manquantes. On les donne ensuite avec `configure`.
- **Le hook et ses guillemets.** Dans un hook qui passe par le shell, `${user_config.…}` est refusé. Lisez la variable d'environnement.

## Étape 5 · Modifier, puis ranger (8 min)

**Le besoin.** Corriger le plugin, et que tout le monde reçoive la correction.

**À vous.**

- Modifiez une phrase de `/helpdesk-outils:parametres`. Dans Claude : `/reload-plugins`, puis relancez le skill.
- Regardez la ligne « Dossier du plugin » : où Claude Code lit-il le plugin ?
- Relancez Claude deux fois : le journal s'allonge.
- Rangez :

  ```bash
  claude plugin uninstall helpdesk-outils@outils-equipe
  mv .claude-de-cote .claude
  ```

- Le dossier de données existe-t-il encore ? Et `pluginConfigs` dans `~/.claude/settings.json` ?

**Pourquoi c'est simple ici.** Un plugin d'un marketplace local se lit **en place**, dans votre dossier. Une modification arrive au `/reload-plugins`, sans changer de version. « Dossier du plugin » est votre dossier source.

**Les pièges.**

- **Sur un marketplace Git, c'est l'inverse.** Le plugin est copié dans `~/.claude/plugins/cache/<marketplace>/<plugin>/<version>/`. Sans nouvelle version dans `plugin.json`, vos collègues ne reçoivent rien. Et `${CLAUDE_PLUGIN_ROOT}` change de dossier à chaque version : n'y écrivez rien.
- **Le plugin laissé installé.** Avec `.claude/` remis en place, chaque hook tournerait deux fois au TP suivant.
- **La désinstallation efface tout.** Le dossier de données, l'équipe et le jeton disparaissent avec le plugin.

## La grille

- [ ] `claude plugin validate` passe, sur le plugin et sur le marketplace.
- [ ] Le dossier `.claude-plugin/` ne contient que le manifeste.
- [ ] Les hooks de `hooks.json` utilisent `${CLAUDE_PLUGIN_ROOT}`.
- [ ] Pendant `/helpdesk-outils:refactorer`, modifier un test existant est refusé.
- [ ] Avec `--plugin-dir`, l'onglet **Errors** est vide, et aucune commande n'est en double.
- [ ] Le marketplace local est ajouté, et le plugin installé sans `--plugin-dir`.
- [ ] `/helpdesk-outils:parametres` affiche votre équipe, et pas le jeton.
- [ ] `journal.txt` donne la longueur du jeton, dans `~/.claude/plugins/data/…`.
- [ ] Le jeton n'est pas dans `~/.claude/settings.json`.
- [ ] Une modification arrive au `/reload-plugins`, sans changer de version.
- [ ] Vous savez dire ce qui change avec un marketplace Git.
- [ ] Le plugin est désinstallé, et `.claude/` remis en place.

Une case vide : corrigez, relancez.

## La solution

Tout est coché ? Comparez avec `exemple/`, un marketplace complet : `.claude-plugin/marketplace.json` et `plugins/helpdesk-outils/`. À regarder en priorité :

- `plugins/helpdesk-outils/.claude-plugin/plugin.json` : le `userConfig` ;
- `plugins/helpdesk-outils/hooks/hooks.json` : les quatre hooks ;
- `plugins/helpdesk-outils/skills/refactorer/SKILL.md` : le chemin de son hook ;
- `plugins/helpdesk-outils/skills/parametres/SKILL.md` et `scripts/bonjour.mjs`.

## Bon à savoir

- **Le TP 4** ajoute un serveur MCP à ce plugin. Il réutilise `api_token`.
- **Pour une équipe** : `claude plugin marketplace add <URL> --scope project` écrit le marketplace dans `.claude/settings.json`, que vous commitez.
- **Avant d'installer le plugin d'un autre** : lisez `hooks/hooks.json`, `.mcp.json` et `bin/`. Un plugin exécute du code avec vos droits.

## Sur votre projet

Le plugin de l'équipe : une skill de portage, deux hooks, publiés sur votre GitLab et installés sur un poste neuf. Le guide : [`alpha3i/jour2/module3-tp3-plugin/plugin-equipe.md`](../../alpha3i/jour2/module3-tp3-plugin/plugin-equipe.md). Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- Un plugin par périmètre : les outils d'un produit, ou la charte commune à tous. Pas un plugin fourre-tout.
- Sur une forge interne (GitLab, Gitea, Bitbucket) : l'URL complète du dépôt, terminée par `.git`. Claude Code lance `git` avec les identifiants du poste.
- Le poste neuf doit avoir Node (les hooks sont en `.mjs`) et Git.
