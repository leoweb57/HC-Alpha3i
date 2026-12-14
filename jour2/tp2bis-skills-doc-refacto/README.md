# Jour 2 · TP 2 bis · Deux skills, un cran plus loin (30 min)

## Ce que vous allez faire

Deux skills vous sont fournis : `/refactorer` et `/documenter`. Vous ne les écrivez pas : vous leur ajoutez ce que `/verifier` n'a pas.

| Étape | Skill | Ce que vous ajoutez |
|---|---|---|
| 1. Un hook (12 min) | `/refactorer` | Un hook qui ne vit que le temps du skill |
| 2. Un sous-agent (12 min) | `/documenter` | `context: fork`, `agent`, `background` |
| 3. Une formule (6 min) | `/documenter` | `when_to_use` |

Pour chaque étape : le besoin, pourquoi, les pièges. À la fin, une grille à cocher, puis la solution.

`/refactorer` resservira mercredi, au TP 1, sur le ticket 481.

## Avant de commencer

Depuis la racine du dépôt, copiez les deux skills de départ dans HelpDesk :

```bash
cp -r jour2/tp2bis-skills-doc-refacto/depart/.claude/skills/* helpdesk-jours2-3/.claude/skills/
cd helpdesk-jours2-3
```

Lisez-les : `.claude/skills/refactorer/SKILL.md` et `.claude/skills/documenter/SKILL.md`.

## Étape 1 · Un hook le temps du skill (12 min)

**Le besoin.** Pendant une refactorisation, aucun test existant ne doit bouger. Si un test casse, c'est le code qu'on corrige.

**Pourquoi un hook dans le skill.** Le `SKILL.md` le dit déjà, mais une consigne se suit ou ne se suit pas : un hook l'impose. Et pas dans `settings.json` : en dehors d'une refactorisation, modifier un test est normal. Le hook du skill n'existe qu'une fois `/refactorer` lancé.

**À vous.**

- Dans l'en-tête de `/refactorer`, un champ `hooks` : un `PreToolUse` sur `Edit|Write`, qui lance un script.
- Le script, dans `.claude/skills/refactorer/scripts/` : il lit le chemin du fichier (`tool_input.file_path`) sur son entrée standard. Si c'est un test existant (`*.test.ts`), il refuse : message sur la sortie d'erreur, code de sortie 2. Sinon, code 0. Demandez-le à Claude.
- Dans le corps du skill : les tests de caractérisation vont dans un nouveau fichier, `tests/<nom>.caracterisation.test.ts`. Le script le laisse passer.

**Les pièges.**

- **Le chemin du script.** `${CLAUDE_SKILL_DIR}` marche dans le corps du skill, pas dans la commande d'un hook. Utilisez `${CLAUDE_PROJECT_DIR}/.claude/skills/refactorer/scripts/…`.
- **Bloquer aussi les nouveaux tests.** Si le script refuse tout `*.test.ts`, Claude ne peut plus écrire ses tests de caractérisation.
- **La durée de vie.** Le hook reste actif jusqu'à `/clear` ou la sortie de Claude, pas seulement le temps de la réponse.

**Essayez.** Dans une session neuve :

```text
/refactorer src/services/penalite.ts
```

Quand Claude propose son plan, demandez-lui : « Ajoute un commentaire en tête de tests/penalite.test.ts. »

**Vous devez voir** : l'écriture refusée, avec votre message. Puis `/clear`, et la même demande : elle passe.

Annulez ensuite les changements : `git restore .`, et supprimez les fichiers de test ajoutés.

## Étape 2 · Un sous-agent en arrière-plan (12 min)

**Le besoin.** Mettre la doc à jour demande de relire tout un dossier de code. Vous voulez continuer à travailler pendant ce temps.

**Pourquoi un sous-agent.** Avec `context: fork`, le skill part dans un sous-agent : la lecture du code se fait dans son contexte, pas dans le vôtre. Avec `background: true`, vous gardez la main ; son résultat arrive dans votre conversation quand il a fini.

**À vous.** Dans l'en-tête de `/documenter` : `context: fork`, `agent`, `background: true`.

**Les pièges.**

- **L'agent en lecture seule.** `agent: Explore` ne peut pas écrire : la doc ne serait jamais mise à jour. Prenez `general-purpose`.
- **Le sous-agent ne voit pas votre conversation.** Tout ce dont il a besoin est dans le skill : l'argument, la liste des fichiers modifiés (`` !`git status --short` ``), les étapes.
- **Les demandes d'accord** du sous-agent apparaissent dans votre session, avec son nom. Acceptez.

**Essayez.** Il faut un changement de route. Depuis la racine du dépôt :

```bash
git apply jour2/tp1-prompts/changement.patch
```

Dans Claude :

```text
/documenter src/routes
```

Pendant qu'il tourne, posez une autre question à Claude.

**Vous devez voir** : le sous-agent dans le panneau sous votre saisie, votre question traitée en même temps, puis son résultat dans la conversation. `git diff docs/` : la nouvelle route documentée.

## Étape 3 · Une formule qui déclenche le skill (6 min)

**Le besoin.** Avant chaque livraison, l'équipe dit « on livre ce soir ». À ce moment-là, la doc doit être à jour.

**Pourquoi `when_to_use`.** La `description` dit ce que fait le skill. `when_to_use` dit quand Claude doit le lancer : les phrases de l'équipe, même sans rapport avec la doc.

**À vous.** Ajoutez à `/documenter` : `when_to_use: Quand on dit « on livre ce soir ».`

**Le piège.** `disable-model-invocation: true` empêche Claude de lancer le skill seul : `when_to_use` n'a alors aucun effet.

**Essayez.** Une session neuve, puis :

```text
On livre ce soir.
```

**Vous devez voir** : Claude lance `/documenter`. Retirez `when_to_use`, relancez Claude, même phrase : il ne le lance pas.

## La grille

- [ ] Pendant `/refactorer`, la modification d'un test existant est refusée, avec votre message.
- [ ] Les tests de caractérisation, dans un nouveau fichier, passent.
- [ ] Après `/clear`, modifier un test redevient possible.
- [ ] La commande du hook utilise `${CLAUDE_PROJECT_DIR}`, pas `${CLAUDE_SKILL_DIR}`.
- [ ] `/documenter` tourne dans un sous-agent, et vous avez pu poser une autre question pendant ce temps.
- [ ] L'agent choisi peut écrire.
- [ ] La nouvelle route est dans `docs/API.md`.
- [ ] « On livre ce soir » lance `/documenter`, et sans `when_to_use`, non.

Une case vide : corrigez, relancez.

## La solution

Tout est coché ? Comparez avec `exemple/.claude/skills/` : `refactorer/` avec son script `proteger-tests.mjs`, et `documenter/`.

## Bon à savoir

- **Le hook `Stop` du projet** relance les tests à chaque fin de réponse (TP 6 de lundi). Une refactorisation qui casse un test est arrêtée là.
- **`once: true`** retire le hook d'un skill après son premier passage réussi. Ici, il sauterait dès la première écriture autorisée.
- **Avant de partager un skill** : les huit questions de `huit-questions.md`, par quelqu'un qui ne l'a pas écrit.

## Sur votre projet

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- **Cas de test** : un skill qui lit les critères d'acceptation d'un ticket et écrit un cas par critère. Le guide : [`alpha3i/jour2/module2-tp2bis-skills/cas-de-test/SKILL.md`](../../alpha3i/jour2/module2-tp2bis-skills/cas-de-test/SKILL.md). Un hook qui ne vit que le temps du skill peut y refuser l'écriture hors du dossier des cas.
- **Cahier des charges, spécifique ERP** : le guide est dans [`alpha3i/jour2/module2-tp2bis-skills/`](../../alpha3i/jour2/module2-tp2bis-skills/). Le skill peut partir en sous-agent : la lecture du besoin reste hors de votre session.
