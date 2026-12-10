# Jour 2 · TP 4 · Le plugin de l'équipe (45 min)

## Point de départ : au choix

### Sur HelpDesk

`helpdesk-jours2-3/.claude/` contient un skill, un sous-agent, des hooks et leurs scripts. Ils ne servent qu'à ceux qui ont cloné ce dépôt.

### Sur votre projet

- **Le plugin de l'équipe** : une skill de portage, deux hooks, publiés sur votre GitLab et installés sur un poste neuf. Le guide : [`alpha3i/jour2/module3-tp4-plugin/plugin-equipe.md`](../../alpha3i/jour2/module3-tp4-plugin/plugin-equipe.md).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Convertir.** Créez un dossier `helpdesk-outils/`, hors de `helpdesk-jours2-3/` :
   - `.claude-plugin/plugin.json` : quatre lignes (nom, description, version, auteur)
   - `skills/` et `agents/` : copiés depuis `.claude/`
   - `hooks/hooks.json` : les hooks de `settings.json`, sous une clé `"hooks"`, avec `${CLAUDE_PLUGIN_ROOT}` à la place de `${CLAUDE_PROJECT_DIR}/.claude/hooks`
   - `scripts/` : les trois scripts
2. **Tester.** `claude plugin validate ./helpdesk-outils`, puis `claude --plugin-dir ./helpdesk-outils` depuis `helpdesk-jours2-3/`. Après une modification : `/reload-plugins`. L'onglet Errors de `/plugin` doit être vide.
3. **Publier.** Un dépôt Git avec `.claude-plugin/marketplace.json` et `plugins/helpdesk-outils/`. Votre voisin l'ajoute et installe le plugin. Changez la version, poussez : il met à jour.

```bash
claude plugin marketplace add <URL Git complète, terminée par .git>
claude plugin install helpdesk-outils@outils-equipe
```

## C'est réussi quand

Votre voisin installe le plugin en deux commandes et lance `/helpdesk-outils:verifier`.

## Les pièges de la conversion

| Piège | Symptôme |
|---|---|
| Un composant rangé dans `.claude-plugin/` | Il n'est pas chargé, sans erreur |
| Un `CLAUDE.md` à la racine du plugin | Il n'est pas lu : les consignes vont dans un skill |
| Les hooks laissés dans `.claude/settings.json` | Chaque hook s'exécute deux fois |
| Les skills laissés dans `.claude/skills/` | Deux commandes : `/verifier` et `/helpdesk-outils:verifier` |
| `hooks.json` sans la clé `"hooks"` en tête | Le fichier ne se charge pas |
| Le nom de l'entrée du marketplace diffère de celui du manifeste | Les skills changent de préfixe |
| La version n'a pas changé | Vos collègues ne reçoivent rien |

## Exemple

`exemple/` est un marketplace complet : `.claude-plugin/marketplace.json` et `plugins/helpdesk-outils/`. Pour l'essayer sans rien publier, depuis `helpdesk-jours2-3/` :

```bash
claude --plugin-dir ../jour2/tp4-plugin/exemple/plugins/helpdesk-outils
```

## Sur votre projet

- Un plugin par périmètre : les outils d'un produit, ou la charte commune à tous. Pas un plugin fourre-tout.
- Sur une forge interne (GitLab, Gitea, Forgejo, Bitbucket) : l'URL complète du dépôt, terminée par `.git`. Claude Code lance `git` avec les identifiants déjà présents sur le poste : clé SSH chargée, ou gestionnaire d'identifiants renseigné.
- Pour toute une équipe : `claude plugin marketplace add <URL> --scope project` écrit le marketplace dans `.claude/settings.json`, que vous commitez.
- Avant d'installer le plugin d'un autre : lisez `hooks/hooks.json`, `.mcp.json` et `bin/`. Un plugin exécute du code avec vos droits.
