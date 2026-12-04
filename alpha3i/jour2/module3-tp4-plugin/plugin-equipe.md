# Jour 2 · Module 3 · TP 4 — Votre plugin d'équipe

Votre idée `plugin-equipe`, à la taille du TP : une skill, deux hooks, un catalogue sur votre GitLab, un poste neuf.

## Ce qu'on met dedans aujourd'hui

| Composant | D'où il vient |
|---|---|
| `skills/portage/` | La skill de portage commune, dans l'état où elle sort de lundi |
| `skills/verifier/` | Votre vérification avant commit (`jour1/module4-tp4-skill/`) |
| `hooks/hooks.json` + `scripts/` | Deux ou trois de vos hooks : `garde-git`, `garde-cp1252`, et la protection des références d'un portage |
| `.claude-plugin/plugin.json` | Le nom, la description, la version, l'auteur |

Pas les 33 skills : une skill qui dépend de myScore installé sur le poste ne s'installe pas mieux par un plugin.

## Les étapes

```bash
claude plugin validate ./outils-equipe
claude --plugin-dir ./outils-equipe          # essai local, sans rien publier
```

Puis un dépôt sur votre GitLab, avec `.claude-plugin/marketplace.json` à la racine et le plugin dans `plugins/`. Sur le poste neuf :

```bash
claude plugin marketplace add https://<votre GitLab>/<groupe>/<dépôt>.git
claude plugin install outils-equipe@<nom du marketplace>
```

Claude Code lance `git` avec les identifiants déjà présents sur le poste : le jeton GitLab doit y être, dans le gestionnaire d'identifiants ou par une clé SSH.

## À comparer

- Votre procédure d'installation actuelle, en nombre d'étapes et en minutes, et la même installation par le plugin.
- Une mise à jour : changez la version, poussez, et regardez ce que reçoit le poste neuf.

## Trois pièges pour vous

- Un plugin ne charge pas de `CLAUDE.md`. Vos consignes d'équipe passent par un skill de fond, ou par un hook de début de session qui les injecte.
- Les hooks du plugin et ceux de `.claude/settings.json` s'additionnent : retirez les doublons.
- Les scripts s'appellent par `${CLAUDE_PLUGIN_ROOT}`, pas par un chemin du poste.
