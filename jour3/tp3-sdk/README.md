# Jour 3 · TP 3 · Le relecteur, hors du terminal (20 min)

## Ce que vous allez faire

Lancer une revue de code par un script, sans ouvrir Claude Code, puis changer ses réglages et mesurer ce que chacun change.

Deux parcours. Choisissez-en un : les étapes ne sont pas les mêmes.

| | Parcours A · Sur HelpDesk | Parcours B · Sur votre projet |
|---|---|---|
| Vous partez de | Le relecteur fourni, en TypeScript ou en Python | Le portage d'une unité Delphi, ou la pré-analyse des issues |
| Vous lancez | Un script de l'Agent SDK | Une commande claude -p, sans personne devant l'écran |
| Vous repartez avec | Le coût de chaque réglage, dans un fichier | Une exécution bornée, et son coût |

## Parcours A · Sur HelpDesk

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Installer (3 min) | La clé API, les dépendances | `npm install` sans erreur |
| 2. Lancer (5 min) | Le script, sur un changement préparé | Une revue s'affiche, une ligne dans `releve.csv` |
| 3. Régler (10 min) | Un réglage à la fois, en tête du script | Une ligne de plus par essai |
| 4. Comparer (2 min) | Vous lisez `releve.csv` | Vous savez ce que chaque réglage a changé |

Le script est fourni, en deux langages : `relecteur.ts` (TypeScript) et `relecteur.py` (Python). Il relit le diff de `helpdesk-jours2-3/` avec les consignes de `REVIEW.md`, par l'Agent SDK : la bibliothèque qui fait tourner Claude Code dans un programme.

### Étape 1 · Installer (3 min)

Il faut une clé API Anthropic.

```bash
export ANTHROPIC_API_KEY=sk-ant-…
cd jour3/tp3-sdk
npm install
```

PowerShell : `$env:ANTHROPIC_API_KEY="sk-ant-…"`.

Pour la version Python, à la place de `npm install` : `pip install claude-agent-sdk`.

> **Attention.** Tant que `ANTHROPIC_API_KEY` est définie dans ce terminal, Claude Code lancé depuis ce terminal facture cette clé, pas votre abonnement. Faites ce TP dans un terminal à part.

### Étape 2 · Lancer (5 min)

Il faut un changement à relire, non commité, dans `helpdesk-jours2-3/`. Depuis la racine du dépôt :

```bash
git apply jour2/tp1-prompts/changement.patch
```

Si le patch est déjà appliqué, `git apply` refuse : c'est bon signe, passez.

Puis, dans `jour3/tp3-sdk/` :

```bash
npx tsx relecteur.ts
```

Python : `python relecteur.py`.

**Vous devez voir** : les outils appelés (`[outil] Bash`, `[outil] Read`), puis les constats de revue, puis une ligne de relevé : la date, le modèle, `success`, les tours, la durée, le coût.

La même ligne est ajoutée à `releve.csv`.

### Étape 3 · Régler (10 min)

En tête de `relecteur.ts`, quatre réglages :

```ts
const MODELE = 'sonnet';
const OUTILS = ['Read', 'Grep', 'Glob', 'Bash(git diff *)'];
const TOURS_MAX = 15;
const BUDGET_MAX = 0.5; // dollars
```

Changez-en un seul, relancez. Trois essais :

| Essai | Le changement | Ce que vous regardez |
|---|---|---|
| 1 | `MODELE = 'haiku'` | Le coût, et la qualité des constats |
| 2 | Retirez `'Read'` de `OUTILS` | Claude ne lit plus que le diff : les constats changent-ils ? |
| 3 | `TOURS_MAX = 2` | Le relevé ne dit plus `success` : le script sort en erreur |

Remettez la valeur d'origine entre deux essais.

### Étape 4 · Comparer (2 min)

```bash
cat releve.csv
```

**Vous devez voir** : une ligne par essai. Pour chacune, dites ce que le réglage a changé dans la revue et dans le coût.

### C'est réussi quand

- Vous avez au moins trois lignes dans `releve.csv`.
- Vous savez dire ce que chaque réglage a changé.
- Vous avez vu le script sortir en erreur quand une borne est atteinte, au lieu de rendre une revue tronquée.

### Ce que le script montre

| Dans le terminal | Dans le script |
|---|---|
| Les règles `allow` | `allowedTools` : pré-autorisés |
| `--permission-mode dontAsk` | `permissionMode: 'dontAsk'` : le reste est refusé, sans question |
| `CLAUDE.md`, les réglages du projet | Rien n'est chargé par défaut : ce que vous passez, et rien d'autre |
| `--max-turns`, `--max-budget-usd` | `maxTurns`, `maxBudgetUsd` : par exécution |
| `/usage` | Le message `result` : coût, durée, tours |

### Bon à savoir

- **Le diff relu** : `git diff HEAD`, donc les changements non commités. Pour relire une branche entière, passez la base en second argument : `npx tsx relecteur.ts ../../helpdesk-jours2-3 origin/main`.
- **`releve.csv` n'est pas commité** : il est dans `.gitignore`.

## Parcours B · Sur votre projet

Deux montages, au choix. Ils reposent sur les mêmes réglages que le script du parcours A : peu d'outils, un mode de permission qui ne demande rien, des bornes, un journal. Ces commandes sont des points de départ : elles n'ont pas été exécutées sur votre code.

### Cas 1 · Atelog : le portage d'une deuxième unité, par une seule commande

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Préparer (5 min) | Les tests DUnitX de `UFonctionsPures.pas`, traduits d'abord | Ils échouent : le code n'existe pas encore |
| 2. Lancer (10 min) | La commande ci-dessous | `rapport.json` existe |
| 3. Relever (5 min) | Le coût, les tours, l'issue, vos interventions | L'issue vaut `success` |

```bash
claude -p "/portage UFonctionsPures.pas" \
  --permission-mode dontAsk \
  --allowedTools "Read,Grep,Glob,Edit,Write,Bash(npm test *),Bash(npx vitest *)" \
  --max-turns 60 --max-budget-usd 5 \
  --output-format json > rapport.json
```

| Option | Ce qu'elle fait |
|---|---|
| `--permission-mode dontAsk` | Ce qui n'est pas dans `--allowedTools` est refusé, sans question. Personne n'est là pour répondre |
| `--max-turns 60 --max-budget-usd 5` | Les bornes de l'exécution |
| `--output-format json` | Le coût, les tours et l'issue, dans `rapport.json` |

Les tests DUnitX disent le résultat attendu : traduits d'abord, ils deviennent la preuve. Le hook de lundi les protège ensuite (`alpha3i/jour1/module6-tp6-hooks/portage/`).

Si l'issue n'est pas `success`, une borne a été atteinte : ne lisez pas le résultat comme un travail fini.

### Cas 2 · Atelog : la pré-analyse des issues, sans écran

```bash
claude -p "Pré-analyse l'issue décrite dans issues/5020.md. Lis le code, ne lance rien. Écris sorties/5020.md : ce qui est lu dans le code, ce qui est supposé, et la mention « non reproduit »." \
  --permission-mode dontAsk \
  --allowedTools "Read,Grep,Glob,Write(sorties/**)" \
  --max-turns 25 --max-budget-usd 1 \
  --output-format json >> journal.jsonl
```

- **Lecture seule, prouvée** : aucun outil de commande, écriture limitée à `sorties/`. Essayez une consigne qui demande d'écrire ailleurs : elle doit être refusée.
- **Rien n'est posté sur GitLab** : le jeton n'est pas dans l'environnement du script.
- **Le texte d'une issue est écrit par quelqu'un d'autre** : c'est une donnée à analyser, pas une consigne à suivre.

### C'est réussi quand

- L'exécution s'arrête seule, dans ses bornes.
- Vous avez relevé son coût, ses tours, et le nombre de fois où vous êtes intervenu.

### Bon à savoir

- **AutoTest** est déjà construit sur l'Agent SDK. Relisez-le avec la grille de ce TP : quels outils par agent, quel mode de permission, quelles bornes, quel coût relevé.
- **Sur abonnement**, le coût affiché est une estimation. Pour un passage chaque nuit, une clé API par usage permet de suivre la dépense.
