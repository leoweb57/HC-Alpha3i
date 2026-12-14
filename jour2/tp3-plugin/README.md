# Jour 2 · TP 3 · Le premier plugin, de bout en bout (60 min)

## Ce que vous allez faire

Faire un plugin avec les outils écrits ce matin, le publier dans un marketplace, l'installer, lui passer des paramètres, puis livrer une nouvelle version. Tout sur votre poste : pas de compte Git.

| Étape | Ce que vous faites |
|---|---|
| 1. Le dossier du plugin | Le manifeste, les skills, l'agent |
| 2. Les hooks | `hooks.json` et ses chemins |
| 3. L'essai | Le plugin chargé pour une session |
| 4. Le marketplace | Un marketplace dans un dossier, puis l'installation |
| 5. Les paramètres | Une équipe et un jeton, saisis par chacun |
| 6. Un skill qui lit les paramètres | Ce que le texte d'un skill reçoit |
| 7. Un hook qui reçoit le jeton | Ce qu'un hook reçoit, et où il écrit |
| 8. Une modification | Un plugin lu en place |
| 9. Une forge sur votre poste | Le plugin servi par un dépôt Git |
| 10. Une nouvelle version | Ce qui arrive, et ce qui n'arrive pas |
| 11. Ranger | Désinstaller, remettre `.claude/` |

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
   ├─ skills/parametres/              nouveau, étape 6
   ├─ agents/relecteur.md             de lundi
   ├─ hooks/hooks.json                les hooks de settings.json, et un nouveau
   └─ scripts/                        les scripts des hooks
```

Tout vient de `helpdesk-jours2-3/.claude/`. Un TP de ce matin n'est pas fini ? Prenez sa solution : `jour2/tp2-verifier-complet/exemple/` et `jour2/tp2bis-skills-doc-refacto/exemple/`.

## Étape 1 · Le dossier du plugin

**Le besoin.** Les skills de ce matin ne servent qu'à ceux qui ont cloné HelpDesk. Un deuxième projet les veut aussi.

**Pourquoi un plugin.** Copier `.claude/` d'un dépôt à l'autre, c'est des copies qui divergent. Le plugin est un seul dossier, versionné, que chacun installe.

**À vous.** Depuis la racine du dépôt :

- Créez `outils-equipe/plugins/helpdesk-outils/` et son manifeste : un nom, une description, la version `1.0.0`, un auteur.
- Copiez les skills et l'agent.
- Vérifiez : `claude plugin validate outils-equipe/plugins/helpdesk-outils`.

**Les pièges.**

- **Le manifeste seul dans `.claude-plugin/`.** Un skill rangé dedans n'est pas chargé, sans erreur.
- **Le nom.** En minuscules, avec des tirets. Il devient le préfixe : `/helpdesk-outils:verifier`.
- **Une croix rouge sur `LICENSE` ou `README`.** Ce sont les règles de l'annuaire public des plugins : ignorez-les. Seule compte la ligne `Validation passed`.

## Étape 2 · Les hooks

**Le besoin.** Les hooks de lundi (formatage, commandes dangereuses, tests avant la fin) doivent suivre le plugin.

**Pourquoi `hooks.json`.** Dans un plugin, les hooks ne sont pas dans `settings.json` : ils ont leur fichier.

**À vous.**

- Copiez les scripts de `.claude/hooks/` dans `scripts/`. Faites-le vous-même, dans le terminal : Claude Code protège les fichiers de `.claude/hooks/`.
- Écrivez `hooks/hooks.json` à partir du bloc `"hooks"` de `helpdesk-jours2-3/.claude/settings.json`.
- Corrigez les chemins, ici et dans l'en-tête de `/refactorer`.
- Validez.

**Les pièges.**

- **La clé `"hooks"` en tête de `hooks.json`.** Sans elle, le fichier ne se charge pas.
- **Les chemins des hooks.** `${CLAUDE_PROJECT_DIR}/.claude/hooks/…` n'existe pas dans le plugin. Le plugin ne sait pas où il sera installé : `${CLAUDE_PLUGIN_ROOT}/scripts/…`.
- **Le hook de `/refactorer`.** Lui aussi pointe vers `${CLAUDE_PROJECT_DIR}/.claude/skills/…`. Laissé tel quel, il ne trouve pas son script, et un test existant se modifie **sans aucun message**. Écrivez `${CLAUDE_PLUGIN_ROOT}/skills/refactorer/scripts/proteger-tests.mjs`.
- **`${CLAUDE_SKILL_DIR}` dans le corps des skills.** Il marche aussi dans un plugin : ne le changez pas.

## Étape 3 · L'essai

**Le besoin.** Voir le plugin marcher avant de le publier.

**Pourquoi `--plugin-dir`.** Il charge le plugin pour une seule session, sans rien installer.

**À vous.**

- Mettez `.claude/` de côté : `cd helpdesk-jours2-3 && mv .claude .claude-de-cote`.
- Lancez Claude avec le plugin.
- `/plugin`, onglet **Errors** : rien. Onglet **Installed** : ce que Claude Code a trouvé dans le plugin.
- Lancez `/helpdesk-outils:verifier`.
- Lancez `/helpdesk-outils:refactorer src/services/penalite.ts`, puis demandez : « Ajoute un commentaire en tête de tests/penalite.test.ts. » L'écriture doit être refusée.

**Les pièges.**

- **`.claude/` laissé en place.** Tout existe en double : `/verifier` et `/helpdesk-outils:verifier`, et chaque hook s'exécute deux fois.
- **Après une modification du plugin.** `/reload-plugins`, sans quitter Claude.

Gardez `.claude/` de côté jusqu'à l'étape 11.

## Étape 4 · Le marketplace

**Le besoin.** Que votre voisin installe le plugin en deux commandes.

**Pourquoi un marketplace dans un dossier.** En équipe, le marketplace est un dépôt Git. Ici, un dossier suffit : mêmes fichiers, mêmes commandes.

**À vous.**

- Écrivez `outils-equipe/.claude-plugin/marketplace.json` : un nom (`outils-equipe`), un propriétaire, votre plugin.
- Validez le marketplace.
- Depuis `helpdesk-jours2-3/` : ajoutez le marketplace (`claude plugin marketplace add ../outils-equipe`), puis installez `helpdesk-outils@outils-equipe`.
- Lancez Claude, **sans** `--plugin-dir`. `/plugin`, onglet **Installed** : votre plugin.

**Les pièges.**

- **Le nom.** `plugins[].name` dans le marketplace et `name` dans `plugin.json` : le même. Sinon les skills changent de préfixe.
- **`source`.** Le chemin du plugin depuis la racine du marketplace : `./plugins/helpdesk-outils`.
- **`--plugin-dir` et le plugin installé en même temps.** Le premier remplace le second, sans prévenir.

## Étape 5 · Les paramètres

**Le besoin.** Chaque collègue a son équipe et son jeton pour l'API HelpDesk. Le plugin doit les connaître, sans que le jeton soit écrit dans le dépôt.

**Pourquoi `userConfig`.** Le plugin déclare les valeurs qu'il attend. Chacun les saisit chez lui. Une valeur `sensitive` est rangée à part, dans le magasin d'identifiants de Claude Code.

**À vous.**

- Dans `plugin.json`, déclarez deux valeurs : `equipe` (texte, défaut `Support`) et `api_token` (texte, `sensitive`).
- Validez.
- Donnez vos valeurs, dans Claude : `/plugin configure helpdesk-outils@outils-equipe`. Équipe : la vôtre. Jeton : `jeton-de-formation`. Ou depuis le terminal :

  ```bash
  echo '{"equipe":"Support N2","api_token":"jeton-de-formation"}' | claude plugin configure helpdesk-outils@outils-equipe --values-stdin
  ```

- Cherchez où sont rangées les deux valeurs : `~/.claude/settings.json`, puis `~/.claude/.credentials.json`.

**Les pièges.**

- **`claude plugin install` ne demande rien.** Il signale les valeurs manquantes. On les donne ensuite avec `configure`.
- **Les clés.** Des lettres, des chiffres et `_`. Pas de tiret.
- **Une valeur saisie se lit au démarrage.** Relancez Claude après `configure`.

## Étape 6 · Un skill qui lit les paramètres

**Le besoin.** Vérifier ce que le plugin reçoit.

**À vous.** Un skill `/helpdesk-outils:parametres` qui affiche un tableau : l'équipe, le jeton, et les deux dossiers du plugin (`${CLAUDE_PLUGIN_ROOT}` et `${CLAUDE_PLUGIN_DATA}`). Une valeur s'écrit `${user_config.<clé>}`. Relancez Claude, puis lancez le skill.

**Vous devez voir** : votre équipe, et à la place du jeton : `[sensitive option 'api_token' not available in skill content]`.

**Les pièges.**

- **Un jeton n'entre jamais dans le texte d'un skill.** Ce texte part dans le contexte de Claude. Seuls les hooks, les serveurs MCP et les serveurs de langage reçoivent un jeton.
- **Notez les deux dossiers.** Vous les comparerez à l'étape 10.

## Étape 7 · Un hook qui reçoit le jeton

**Le besoin.** Prouver que le jeton arrive au plugin, sans jamais l'afficher.

**Pourquoi un hook `SessionStart`.** Il tourne à chaque démarrage de session. Ce qu'il écrit sur sa sortie entre dans le contexte de Claude.

**À vous.**

- Demandez à Claude un script `scripts/bonjour.mjs`. Il lit l'équipe et le jeton dans ses variables d'environnement. Il ajoute une ligne à `journal.txt`, dans le dossier de données du plugin : la date, l'équipe, et la **longueur** du jeton, jamais sa valeur. Il affiche la même ligne.
- Déclarez-le dans `hooks.json`, sur l'évènement `SessionStart`.
- Relancez Claude, puis demandez : « Qu'est-ce que le plugin t'a dit au démarrage ? »
- Ouvrez `journal.txt`, dans le dossier de données affiché à l'étape 6.

**Vous devez voir** : « jeton reçu, 18 caractères ».

**Les pièges.**

- **Le nom de la variable.** `CLAUDE_PLUGIN_OPTION_` suivi de la clé en majuscules : `CLAUDE_PLUGIN_OPTION_API_TOKEN`.
- **La valeur par défaut.** Le skill affiche `Support` tant que rien n'est saisi. Le hook, lui, ne la reçoit pas : sa variable est absente.
- **Où écrire.** Dans le dossier de données (`CLAUDE_PLUGIN_DATA`), jamais dans le dossier du plugin.
- **`${user_config.…}` dans un hook.** Refusé dans une commande qui passe par le shell. Lisez la variable d'environnement.

## Étape 8 · Une modification

**Le besoin.** Corriger une phrase du plugin.

**À vous.** Modifiez une phrase de `/helpdesk-outils:parametres`, sans changer la version. Dans Claude : `/reload-plugins`, puis relancez le skill.

**Vous devez voir** : la phrase modifiée. « Dossier du plugin » : votre dossier `outils-equipe/plugins/helpdesk-outils`.

**Pourquoi.** Un plugin d'un marketplace ajouté par un dossier est lu **en place**. Pratique pour la mise au point. Mais vos collègues, eux, installent depuis un dépôt Git : ça ne se passe pas comme ça. Les étapes 9 et 10 le montrent.

## Étape 9 · Une forge sur votre poste

**Le besoin.** Voir ce que vit un collègue qui installe depuis la forge, sans compte Git.

**Pourquoi un dépôt nu.** Un dépôt Git « nu » (`--bare`) est ce qu'héberge une forge. Claude Code le clone par une URL `file://`, comme une URL GitLab.

**À vous.**

1. Faites du plugin un dépôt Git, puis son dépôt nu :

   ```bash
   cd outils-equipe/plugins/helpdesk-outils
   git init && git add -A && git commit -m "1.0.0"
   git clone --bare . ../../../forge/helpdesk-outils.git
   git remote add origin ../../../forge/helpdesk-outils.git
   ```

2. Dans `marketplace.json`, la `source` du plugin devient un dépôt Git :

   ```json
   "source": { "source": "url", "url": "file:///<chemin complet>/forge/helpdesk-outils.git" }
   ```

   Le chemin complet : `pwd` dans `forge/`. Sous Git Bash, `pwd -W` le donne au format Windows : `file:///C:/Users/…`.

3. Depuis `helpdesk-jours2-3/` :

   ```bash
   claude plugin marketplace update outils-equipe
   claude plugin update helpdesk-outils@outils-equipe
   ```

   `update` répond « already at the latest version (1.0.0) » : normal, la version n'a pas changé.

4. Relancez Claude, puis `/helpdesk-outils:parametres`.

**Vous devez voir** : « Dossier du plugin » dans `~/.claude/plugins/cache/outils-equipe/helpdesk-outils/1.0.0`. Le plugin est maintenant une copie, rangée par version. L'équipe et le jeton sont toujours là.

**Les pièges.**

- **`file://` suivi d'un chemin complet.** Trois barres obliques sous Windows (`file:///C:/…`). Un chemin relatif ne marche pas.
- **`forge/` hors du plugin.** Un dépôt nu dans le dossier du plugin serait copié avec lui.

## Étape 10 · Une nouvelle version

**Le besoin.** Livrer une correction à toute l'équipe.

**À vous.**

1. Modifiez une phrase de `/helpdesk-outils:parametres`, commitez, `git push origin HEAD`. **Sans** changer la version. Puis `claude plugin update helpdesk-outils@outils-equipe`.
2. Passez `version` à `1.0.1` dans `plugin.json`, commitez, poussez, mettez à jour.
3. Relancez Claude, puis `/helpdesk-outils:parametres`, puis ouvrez `journal.txt`.

**Vous devez voir.**

| | Après le 1 | Après le 2 |
|---|---|---|
| `claude plugin update` | « already at the latest version (1.0.0) » | « updated from 1.0.0 to 1.0.1 » |
| Dossier du plugin | `…/1.0.0` | `…/1.0.1` : il a changé |
| Dossier de données | Le même | Le même : le journal a gardé ses lignes |

**Les pièges.**

- **« J'ai poussé, mais personne ne l'a ».** La version n'a pas changé.
- **Écrire dans le dossier du plugin.** Il change à chaque version : tout ce qu'on y écrit est perdu. C'est le rôle du dossier de données.
- **Une session déjà ouverte.** Elle garde l'ancienne version : `/reload-plugins`, ou relancer Claude.

**À vous de réfléchir.** Vous livrez la 1.0.1 à toute l'équipe. Comment vérifieriez-vous, avant, qu'elle aide toujours Claude, et qu'elle ne fait pas moins bien que la 1.0.0 ? Notez votre idée : la réponse est dans la solution.

## Étape 11 · Ranger

**À vous.** Depuis `helpdesk-jours2-3/` :

```bash
claude plugin uninstall helpdesk-outils@outils-equipe
mv .claude-de-cote .claude
```

Le dossier de données existe-t-il encore ? Et `pluginConfigs` dans `~/.claude/settings.json` ?

**Les pièges.**

- **Le plugin laissé installé.** Avec `.claude/` remis en place, chaque hook tournerait deux fois au TP suivant.
- **La désinstallation efface tout.** Le dossier de données, l'équipe et le jeton disparaissent avec le plugin.

## La grille

- [ ] `claude plugin validate` passe, sur le plugin et sur le marketplace.
- [ ] Le dossier `.claude-plugin/` ne contient que le manifeste.
- [ ] Les hooks de `hooks.json` utilisent `${CLAUDE_PLUGIN_ROOT}`.
- [ ] Pendant `/helpdesk-outils:refactorer`, modifier un test existant est refusé.
- [ ] Avec `--plugin-dir`, l'onglet **Errors** est vide, et aucune commande n'est en double.
- [ ] Le plugin est installé depuis le marketplace, sans `--plugin-dir`.
- [ ] L'équipe est dans `~/.claude/settings.json`, le jeton n'y est pas.
- [ ] `/helpdesk-outils:parametres` affiche votre équipe, et pas le jeton.
- [ ] `journal.txt` donne la longueur du jeton, dans le dossier de données.
- [ ] En local, une modification arrive au `/reload-plugins`, sans changer de version.
- [ ] Depuis la forge, un push sans nouvelle version n'arrive pas.
- [ ] Avec la version `1.0.1`, le dossier du plugin change, le dossier de données reste.
- [ ] Le plugin est désinstallé, et `.claude/` remis en place.

Une case vide : corrigez, relancez.

## La solution

Tout est coché ? Comparez avec `exemple/`, un marketplace complet : `.claude-plugin/marketplace.json` et `plugins/helpdesk-outils/`. À regarder en priorité :

- `plugins/helpdesk-outils/.claude-plugin/plugin.json` : le `userConfig` ;
- `plugins/helpdesk-outils/hooks/hooks.json` : les quatre hooks ;
- `plugins/helpdesk-outils/skills/refactorer/SKILL.md` : le chemin de son hook ;
- `plugins/helpdesk-outils/skills/parametres/SKILL.md` et `scripts/bonjour.mjs`.

### Évaluer le plugin (étape 10)

Claude Code a une commande pour ça : `claude plugin eval`.

- **Des cas écrits à l'avance**, dans le dossier `evals/` du plugin. Un cas, c'est une demande (`prompt.md`) et ce qu'on attend de la réponse (`graders/`).
- **Joués deux fois** : avec le plugin, puis sans. Le rapport donne un score pour chaque version, et l'écart entre les deux. Un plugin qui n'aide pas se voit tout de suite.
- **Pour démarrer** : `claude plugin eval init` pose des questions et écrit les premiers cas avec vous.
- **À relancer** à chaque nouvelle version, avant de la pousser.

Le marketplace de la solution pointe vers le dossier du plugin, comme à l'étape 4.

## Bon à savoir

- **Le TP 4** ajoute un serveur MCP à ce plugin. Il réutilise `api_token`.
- **Pour une équipe** : `claude plugin marketplace add <URL> --scope project` écrit le marketplace dans `.claude/settings.json`, que vous commitez.
- **La mise à jour automatique** est désactivée par défaut, hors des marketplaces d'Anthropic. Elle s'active dans `/plugin`, onglet **Marketplaces**.
- **Avant d'installer le plugin d'un autre** : lisez `hooks/hooks.json`, `.mcp.json` et `bin/`. Un plugin exécute du code avec vos droits.

## Sur votre projet

Le plugin de l'équipe : une skill de portage, deux hooks, publiés sur votre GitLab et installés sur un poste neuf. Le guide : [`alpha3i/jour2/module3-tp3-plugin/plugin-equipe.md`](../../alpha3i/jour2/module3-tp3-plugin/plugin-equipe.md). Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- Un plugin par périmètre : les outils d'un produit, ou la charte commune à tous. Pas un plugin fourre-tout.
- Sur une forge interne (GitLab, Gitea, Bitbucket) : l'URL complète du dépôt, terminée par `.git`. Claude Code lance `git` avec les identifiants du poste.
- Le poste neuf doit avoir Node (les hooks sont en `.mjs`) et Git.
