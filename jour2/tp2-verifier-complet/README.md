# Jour 2 · TP 2 · Enrichir /verifier (25 min)

## Ce que vous allez faire

Reprendre le `/verifier` de lundi et en faire un skill complet : il lance les tests, mesure la couverture par un script, accepte un dossier en argument, et range son format de retours dans une annexe.

Pour chaque étape : le besoin, pourquoi, le piège. À vous d'écrire le skill, seul ou avec Claude. À la fin, une grille à cocher, puis la solution pour comparer.

Tout se passe dans `helpdesk-jours2-3/`. Le skill de lundi est dans `.claude/skills/verifier/SKILL.md`.

## Avant de commencer

Le script de couverture est fourni : `scripts/couverture.mjs`. Vérifiez qu'il marche :

```bash
cd helpdesk-jours2-3
node scripts/couverture.mjs --seuil 80 --dossier src/services
```

**Vous devez voir** : `ECHEC src/services/penalite.ts 78 %`, puis une ligne de bilan.

| Option du script | Ce qu'elle fait |
|---|---|
| `--seuil 80` | Le seuil, en pourcentage |
| `--dossier src/services` | Ne juge que les fichiers de ce dossier |
| `--modifies` | Ne juge que les fichiers modifiés depuis le dernier commit |

Code de sortie : 0 tout passe, 1 un fichier est sous le seuil, 2 pas de rapport.

## Étape 1 · Les tests et la couverture (10 min)

**Le besoin.** `/verifier` doit lancer les tests et dire si un fichier modifié est mal couvert.

**Pourquoi un script pour la couverture.** Sans script, Claude lit le rapport complet : des centaines de lignes dans le contexte, et une estimation qui change d'une fois à l'autre. Le script fait le calcul et rend quatre lignes. Ce qui est déterministe va dans un script.

**À vous.** Ajoutez au skill :

- une étape « les tests » : lancer `npx vitest run` ; un test rouge est un retour bloquant ;
- une étape « la couverture » : lancer le script avec `--seuil 80 --modifies` ; une ligne `ECHEC` est un retour bloquant ;
- le script, rangé dans le dossier du skill (`.claude/skills/verifier/scripts/`) ;
- les deux commandes dans `allowed-tools`, pour qu'elles passent sans demande d'accord.

**Les pièges.**

- **Le chemin du script.** `node scripts/couverture.mjs` dépend du dossier où Claude se trouve, et casse quand le skill part dans un plugin (TP 4). Utilisez `${CLAUDE_SKILL_DIR}` : Claude Code le remplace par le dossier du skill avant de le lire.
- **Un `allowed-tools` mal visé.** `Bash(node *)` autorise n'importe quel script Node : visez le script. Et attention aux guillemets : le chemin arrive entre guillemets (`couverture.mjs" --seuil`), donc `Bash(node *couverture.mjs *)` ne correspond pas. Écrivez `Bash(node *couverture.mjs*)`.
- **Le test « réparé ».** Sans consigne, Claude peut modifier un test rouge pour le faire passer. Interdisez-le.
- **Le rapport complet.** Si Claude ouvre `coverage/`, le script ne sert plus à rien. Dites-lui de recopier la ligne `ECHEC` et de ne pas ouvrir le rapport.

## Étape 2 · Un argument (5 min)

**Le besoin.** `/verifier src/services` ne vérifie que ce dossier.

**Pourquoi.** Sur un gros changement, on veut vérifier une partie à la fois. Le même skill sert alors dans plusieurs cas, sans le recopier.

**À vous.** Utilisez `$ARGUMENTS` dans le corps du skill, et `argument-hint` dans l'en-tête. Avec un chemin, la couverture passe à `--dossier <chemin>`.

**Les pièges.**

- **Pas d'argument.** `$ARGUMENTS` est alors vide. Dites ce que fait le skill dans ce cas : tout ce qui a changé.
- **`argument-hint` ne fait rien.** C'est l'aide affichée quand on tape `/verifier`. Le traitement de l'argument est dans le corps.

## Étape 3 · Une annexe (5 min)

**Le besoin.** Le `SKILL.md` tient sur une page.

**Pourquoi.** Le `SKILL.md` est lu à chaque appel. Le format des retours et les exemples ne servent qu'à la dernière étape : dans un fichier à part, Claude ne les lit qu'à ce moment.

**À vous.** Sortez les gravités et le format d'une ligne de retour dans `format-retours.md`, à côté du `SKILL.md`. Terminez le skill par : « N bloquants, M à corriger, P remarques. Je corrige, ou vous corrigez ? »

**Le piège.** Une annexe que le `SKILL.md` ne cite pas n'est jamais lue. Écrivez où elle est et quand l'ouvrir : `Suis le format de [format-retours.md](format-retours.md).`

## Étape 4 · Essayer (5 min)

Il faut un changement sur un fichier mal couvert. Dans `helpdesk-jours2-3/` :

```bash
echo "// essai du TP 2" >> src/services/penalite.ts
```

PowerShell :

```powershell
Add-Content src/services/penalite.ts "// essai du TP 2"
```

Lancez `claude`, puis `/verifier`, puis `/verifier src/routes`.

À la fin : `git restore src/services/penalite.ts`.

## La grille

Cochez ce que fait votre skill :

- [ ] `/verifier` lance les tests, et un test rouge est un retour bloquant.
- [ ] Le skill interdit de modifier un test.
- [ ] `/verifier` signale `src/services/penalite.ts` sous 80 %, en recopiant la ligne `ECHEC`.
- [ ] Claude n'a pas ouvert le rapport de couverture.
- [ ] Le script est dans le dossier du skill, appelé avec `${CLAUDE_SKILL_DIR}`.
- [ ] Les tests et le script sont passés sans demande d'accord.
- [ ] `allowed-tools` vise le script, pas `node` en entier.
- [ ] `/verifier src/routes` ne parle pas de `penalite.ts`.
- [ ] Sans argument, le skill vérifie tout ce qui a changé.
- [ ] Le format des retours est dans `format-retours.md`, cité par le `SKILL.md`.
- [ ] Le `SKILL.md` tient sur une page.
- [ ] La réponse finit par « N bloquants, M à corriger, P remarques ».

Une case vide : corrigez, relancez.

## La solution

Tout est coché ? Comparez avec `exemple/.claude/skills/verifier/` : le `SKILL.md`, `format-retours.md`, `exemples.md` et le script. Pour l'essayer tel quel, copiez le dossier à la place du vôtre.

**Pour aller plus loin** : une option `--ui`, qui ouvre l'interface avec le serveur MCP Playwright, crée un ticket et vérifie qu'il apparaît. Voyez l'étape 6 de la solution.

## Bon à savoir

- **Une demande d'accord quand même.** Si Claude enchaîne deux commandes dans un seul appel (`npx eslint …; npx vitest …`), aucune règle de `allowed-tools` ne correspond. Acceptez.
- **Les tests tournent deux fois.** À l'étape des tests, puis dans le script de couverture. Le script reste autonome.
- **Le seuil informe, il n'impose pas.** Claude peut passer outre. Pour l'imposer : un hook `Stop`, ou la CI (mercredi).

## Sur votre projet

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- **Analyse d'écarts** : votre prompt du TP 1 devient un skill avec un argument : `/analyse-ecarts <dossier du besoin>`. Mêmes étapes 2 et 3 : un argument, le format des retours dans une annexe.
- **AutoTest** : partez du `/verifier` écrit lundi, [`alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md`](../../alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md). Il n'a ni tests ni couverture. L'étape 1 devient : « chaque fichier modifié a un fichier de test modifié ». Demandez à Claude ce script de dix lignes, sur `git diff --name-only`.
- Le script de couverture fourni lit `coverage/coverage-summary.json` (format Istanbul : Vitest, Jest, Karma). Pour un autre outil, gardez la sortie (`ECHEC`, `OK`, une ligne de bilan, un code de sortie) et changez la lecture.
