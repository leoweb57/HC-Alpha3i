# Jour 2 · Module 3 · TP 4 — Votre plugin d'équipe

Votre idée de plugin d'équipe, à la taille du TP : une skill, deux hooks, un catalogue sur votre GitLab, un poste neuf.

## Ce qu'on met dedans aujourd'hui

| Composant | D'où il vient |
|---|---|
| `skills/portage/` | La skill de portage commune, dans l'état où elle sort de lundi |
| `skills/verifier/` | Votre vérification avant commit (`jour1/module4-tp4-skill/`) |
| `hooks/hooks.json` + `scripts/` | Les hooks de lundi : `bat-crlf.mjs` (AutoTest) et `proteger-references.mjs` (portage), dans `alpha3i/jour1/module6-tp6-hooks/` |
| `.claude-plugin/plugin.json` | Le nom, la description, la version, l'auteur |

Pas les 33 skills : une skill qui dépend de myScore installé sur le poste ne s'installe pas mieux par un plugin.

## Les étapes

```bash
claude plugin validate ./outils-alpha3i
claude --plugin-dir ./outils-alpha3i          # essai local, sans rien publier
```

Puis un dépôt sur votre GitLab, avec `.claude-plugin/marketplace.json` à la racine et le plugin dans `plugins/`. Sur le poste neuf :

```bash
claude plugin marketplace add https://<votre GitLab>/<groupe>/<dépôt>.git
claude plugin install outils-alpha3i@forge-alpha3i
```

Ici, le plugin s'appelle `outils-alpha3i` et le marketplace `forge-alpha3i` (le `name` de `marketplace.json`). Deux noms distincts : on ne les confond pas.

Claude Code lance `git` avec les identifiants déjà présents sur le poste : le jeton GitLab doit y être, dans le gestionnaire d'identifiants ou par une clé SSH.

Le poste neuf doit avoir Node (les hooks sont en `.mjs`) et Git for Windows.

Si la forge refuse (certificat interne, pas de clé) : un dossier partagé marche aussi, `claude plugin marketplace add <chemin du dossier>`.

## À comparer

- Votre procédure d'installation actuelle, en nombre d'étapes et en minutes, et la même installation par le plugin.
- Une mise à jour : changez la version, poussez, et regardez ce que reçoit le poste neuf.

## Trois pièges pour vous

- Un plugin ne charge pas de `CLAUDE.md`. Vos consignes d'équipe passent par un skill de fond, ou par un hook de début de session qui les injecte.
- Les hooks du plugin et ceux de `.claude/settings.json` s'additionnent : retirez les doublons.
- Les scripts s'appellent par `${CLAUDE_PLUGIN_ROOT}`, pas par un chemin du poste.
