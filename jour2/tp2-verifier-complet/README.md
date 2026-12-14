# Jour 2 · TP 2 · Enrichir /verifier (25 min)

## Ce que vous allez faire

Reprendre le `/verifier` de lundi, lui ajouter les tests et la couverture, lui donner un argument, et l'alléger.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Ajouter (10 min) | Deux étapes : les tests, la couverture par un script | `/verifier` signale un fichier sous 80 % |
| 2. Paramétrer (5 min) | Un argument : le dossier à vérifier | `/verifier src/services` ne regarde que ce dossier |
| 3. Alléger (5 min) | Le format des retours sort dans un fichier annexe | Le `SKILL.md` tient sur une page |
| 4. Essayer (5 min) | Vous lancez `/verifier` sur un changement préparé | Une ligne `ECHEC` sur `penalite.ts` |

Le script de couverture est fourni : vous ne l'écrivez pas. Il est dans `helpdesk-jours2-3/scripts/couverture.mjs`.

## Avant de commencer

Tout se passe dans `helpdesk-jours2-3/`. Le skill de lundi est dans `.claude/skills/verifier/SKILL.md`.

Vérifiez que le script marche :

```bash
cd helpdesk-jours2-3
node scripts/couverture.mjs --seuil 80 --dossier src/services
```

**Vous devez voir** : une ligne par fichier sous le seuil, dont `ECHEC src/services/penalite.ts 78 %`, puis une ligne de bilan.

| Option du script | Ce qu'elle fait |
|---|---|
| `--seuil 80` | Le seuil, en pourcentage |
| `--dossier src/services` | Ne juge que les fichiers de ce dossier |
| `--modifies` | Ne juge que les fichiers modifiés depuis le dernier commit |

Code de sortie : 0 tout passe, 1 un fichier est sous le seuil, 2 pas de rapport.

## Étape 1 · Ajouter les tests et la couverture (10 min)

### 1.1 Copier le script à côté du skill

```bash
mkdir -p .claude/skills/verifier/scripts
cp scripts/couverture.mjs .claude/skills/verifier/scripts/
```

Le skill emporte son script : il marchera aussi dans le plugin du TP 4.

### 1.2 Ajouter deux étapes dans `SKILL.md`

Ouvrez `.claude/skills/verifier/SKILL.md`. Avant l'étape des retours, ajoutez :

```markdown
## Les tests

Lance `npx vitest run`. Un test rouge est un retour « bloquant ». Ne modifie aucun test.

## La couverture

Lance : `node "${CLAUDE_SKILL_DIR}/scripts/couverture.mjs" --seuil 80 --modifies`
Une ligne ECHEC est un retour « bloquant » : recopie-la telle quelle. N'ouvre pas le rapport complet.
```

`${CLAUDE_SKILL_DIR}` : le dossier du skill. Claude Code le remplace avant de lire le fichier.

### 1.3 Autoriser les deux commandes

Dans l'en-tête, complétez `allowed-tools` :

```yaml
allowed-tools: Bash(git status *) Bash(git diff *) Bash(npx eslint *) Bash(npx vitest *) Bash(node *couverture.mjs *)
```

## Étape 2 · Paramétrer (5 min)

Ajoutez dans l'en-tête :

```yaml
argument-hint: "[dossier]"
```

Et en haut du corps du skill :

```markdown
Arguments reçus : « $ARGUMENTS ». Un chemin limite la vérification à ce dossier. Sans argument : tout ce qui a changé.
```

À l'étape de la couverture, ajoutez la variante avec un chemin :

```markdown
Avec un chemin : `node "${CLAUDE_SKILL_DIR}/scripts/couverture.mjs" --seuil 80 --dossier <chemin>`
```

| Élément | Ce qu'il fait |
|---|---|
| `argument-hint` | L'aide affichée quand on tape `/verifier`. Aucun effet sur l'exécution |
| `$ARGUMENTS` | Remplacé par ce que vous tapez après `/verifier` |

**Pour aller plus loin**, un binôme sur deux : une option `--ui`, qui ouvre l'interface avec le serveur MCP Playwright, crée un ticket et vérifie qu'il apparaît. Voyez l'étape 6 de l'exemple.

## Étape 3 · Alléger (5 min)

Créez `.claude/skills/verifier/format-retours.md`. Déplacez-y la définition des gravités et le format d'une ligne de retour.

Dans `SKILL.md`, à leur place :

```markdown
Suis le format de [format-retours.md](format-retours.md).
```

Claude ne lit ce fichier que quand il arrive à cette étape. Faites de même avec vos exemples, dans `exemples.md`.

Terminez le skill par la question, avec les trois gravités :

```markdown
Termine par : « N bloquants, M à corriger, P remarques. Je corrige, ou vous corrigez ? »
```

## Étape 4 · Essayer (5 min)

Il faut un changement sur un fichier mal couvert. Le patch `jour2/tp1-prompts/changement.patch` ne touche que `src/routes/tickets.ts`, couvert à 86 % : il ne donne aucune ligne `ECHEC`. Modifiez aussi `penalite.ts`, couvert à 78 %.

Depuis la racine du dépôt, si le patch n'est pas déjà appliqué :

```bash
git apply jour2/tp1-prompts/changement.patch
```

Puis, dans `helpdesk-jours2-3/` :

```bash
echo "// essai du TP 2" >> src/services/penalite.ts
```

PowerShell :

```powershell
Add-Content src/services/penalite.ts "// essai du TP 2"
```

Lancez `claude`, puis :

```text
/verifier
```

**Vous devez voir** : un retour « bloquant » sur `src/services/penalite.ts`, sous le seuil de 80 %. Puis la question « N bloquants, M à corriger, P remarques ».

Essayez ensuite l'argument :

```text
/verifier src/routes
```

**Vous devez voir** : la vérification ne porte que sur `src/routes/tickets.ts`. Pas de ligne sur `penalite.ts`.

À la fin, retirez la ligne d'essai :

```bash
git restore src/services/penalite.ts
```

## C'est réussi quand

- `/verifier` signale `penalite.ts` sous le seuil, sans ouvrir le rapport de couverture.
- `/verifier src/routes` ne regarde que ce dossier.
- Le `SKILL.md` tient sur une page.

## Exemple

`exemple/.claude/skills/verifier/` : le `SKILL.md`, deux annexes, le script. Pour l'essayer tel quel, copiez le dossier à la place du vôtre.

## Bon à savoir

- **Une demande d'accord.** Si Claude enchaîne deux commandes dans un seul appel (`npx eslint …; npx vitest …`), aucune règle de `allowed-tools` ne correspond : Claude Code vous demande votre accord. Acceptez.
- **Les tests tournent deux fois.** Une fois à l'étape des tests, une fois dans le script de couverture. C'est le prix de la simplicité : le script reste autonome.
- **Le seuil informe, il n'impose pas.** Claude peut passer outre. Pour l'imposer : un hook `Stop`, ou la CI (mercredi).

## Pourquoi un script

| Sans script | Avec le script |
|---|---|
| Claude lit le rapport complet : des centaines de lignes dans le contexte | Quatre lignes |
| Une estimation, qui change d'une fois à l'autre | Un calcul, toujours le même |
| « La couverture semble correcte » | Un code de sortie |

## Sur votre projet

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- **Analyse d'écarts** : votre prompt du TP 1 devient un skill avec un argument : `/analyse-ecarts <dossier du besoin>`. Mêmes étapes 2 et 3 : un argument, le format des retours dans une annexe.
- **AutoTest** : partez du `/verifier` écrit lundi, [`alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md`](../../alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md). Il n'a ni tests ni couverture. L'étape 1 devient : « chaque fichier modifié a un fichier de test modifié ». Demandez à Claude ce script de dix lignes, sur `git diff --name-only`.
- Le script de couverture fourni lit `coverage/coverage-summary.json` (format Istanbul : Vitest, Jest, Karma). Pour un autre outil, gardez la sortie (`ECHEC`, `OK`, une ligne de bilan, un code de sortie) et changez la lecture.
