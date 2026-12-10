# Jour 3 · TP 3 · Le relecteur, hors du terminal (20 min)

## Ce que vous allez faire

Lancer une revue de code par un script, sans ouvrir Claude Code, puis changer ses réglages et mesurer ce que chacun change.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Installer (3 min) | La clé API, les dépendances | `npm install` sans erreur |
| 2. Lancer (5 min) | Le script, sur un changement préparé | Une revue s'affiche, une ligne dans `releve.csv` |
| 3. Régler (10 min) | Un réglage à la fois, en tête du script | Une ligne de plus par essai |
| 4. Comparer (2 min) | Vous lisez `releve.csv` | Vous savez ce que chaque réglage a changé |

Le script est fourni, en deux langages : `relecteur.ts` (TypeScript) et `relecteur.py` (Python). Il relit le diff de `helpdesk-jours2-3/` avec les consignes de `REVIEW.md`, par l'Agent SDK : la bibliothèque qui fait tourner Claude Code dans un programme.

## Étape 1 · Installer (3 min)

Il faut une clé API Anthropic.

```bash
export ANTHROPIC_API_KEY=sk-ant-…
cd jour3/tp3-sdk
npm install
```

PowerShell : `$env:ANTHROPIC_API_KEY="sk-ant-…"`.

Pour la version Python, à la place de `npm install` : `pip install claude-agent-sdk`.

> **Attention.** Tant que `ANTHROPIC_API_KEY` est définie dans ce terminal, Claude Code lancé depuis ce terminal facture cette clé, pas votre abonnement. Faites ce TP dans un terminal à part.

## Étape 2 · Lancer (5 min)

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

## Étape 3 · Régler (10 min)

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

## Étape 4 · Comparer (2 min)

```bash
cat releve.csv
```

**Vous devez voir** : une ligne par essai. Pour chacune, dites ce que le réglage a changé dans la revue et dans le coût.

## C'est réussi quand

- Vous avez au moins trois lignes dans `releve.csv`.
- Vous savez dire ce que chaque réglage a changé.
- Vous avez vu le script sortir en erreur quand une borne est atteinte, au lieu de rendre une revue tronquée.

## Ce que le script montre

| Dans le terminal | Dans le script |
|---|---|
| Les règles `allow` | `allowedTools` : pré-autorisés |
| `--permission-mode dontAsk` | `permissionMode: 'dontAsk'` : le reste est refusé, sans question |
| `CLAUDE.md`, les réglages du projet | Rien n'est chargé par défaut : ce que vous passez, et rien d'autre |
| `--max-turns`, `--max-budget-usd` | `maxTurns`, `maxBudgetUsd` : par exécution |
| `/usage` | Le message `result` : coût, durée, tours |

## Bon à savoir

- **Le diff relu** : `git diff HEAD`, donc les changements non commités. Pour relire une branche entière, passez la base en second argument : `npx tsx relecteur.ts ../../helpdesk-jours2-3 origin/main`.
- **`releve.csv` n'est pas commité** : il est dans `.gitignore`.

## Sur votre projet

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- **Sans pilotage** : un portage lancé par une commande, ou la pré-analyse des issues la nuit. Le guide : [`alpha3i/jour3/module3-tp3-sdk/sans-pilotage.md`](../../alpha3i/jour3/module3-tp3-sdk/sans-pilotage.md).
- Passez votre dossier et votre base : `npx tsx relecteur.ts <chemin de votre projet> origin/main`. Remplacez `REVIEW.md` par vos consignes de revue.
- Vous avez déjà un outil construit sur l'Agent SDK ? Lisez-le avec la même grille : quels outils par étape, quel mode de permission, quelles bornes, quel coût relevé. Un `bypassPermissions` se justifie par ce qui l'entoure : des outils comptés et des hooks qui gardent les écritures.
