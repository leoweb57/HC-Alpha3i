# Jour 2 · TP 3 · Un skill de documentation ou de refactorisation (25 min)

## Ce que vous allez faire

Écrire un skill pour une tâche qui revient, l'essayer, puis le faire relire par votre voisin.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Choisir (2 min) | `/documenter`, `/refactorer`, ou une tâche de votre équipe | Vous savez quand vous le lanceriez |
| 2. Écrire (10 min) | L'en-tête, l'argument, cinq étapes au plus | Le skill apparaît quand vous tapez `/` |
| 3. Essayer (8 min) | Vous le lancez sur un cas préparé | Il fait ce que dit chaque étape |
| 4. Relire (5 min) | Votre voisin passe le skill aux huit questions | Vous savez ce qu'il faut corriger |

## Avant de commencer

Tout se passe dans `helpdesk-jours2-3/`. Vos skills vont dans `.claude/skills/<nom>/SKILL.md`.

Deux exemples sont fournis, à lire avant d'écrire : `exemple/.claude/skills/documenter/` et `exemple/.claude/skills/refactorer/`.

## Étape 1 · Choisir (2 min)

| Skill | Ce qu'il fait | Quand on le lance |
|---|---|---|
| `/documenter <dossier>` | Met la doc de `docs/` à jour d'après le code | Après un changement de route ou de règle métier |
| `/refactorer <fichier>` | Refactorise par petits pas, sans changer le comportement | Avant de toucher un fichier difficile |
| Le vôtre | La tâche que votre équipe répète | À vous de le dire |

Les deux familles :

| | Référence | Procédure |
|---|---|---|
| Exemple | des conventions, un gabarit | `/refactorer`, `/livrer` |
| Déclenchement | par Claude, quand le sujet arrive | par vous seulement : `disable-model-invocation: true` |
| Risque | chargé trop souvent | lancé au mauvais moment |

## Étape 2 · Écrire (10 min)

```bash
mkdir -p .claude/skills/documenter
```

Créez `.claude/skills/documenter/SKILL.md`. Le squelette :

```markdown
---
name: documenter
description: Met à jour la documentation d'un module à partir du code. Pour « documente », « mets la doc à jour ».
argument-hint: "[dossier]"
allowed-tools: Bash(git status *) Bash(git diff *)
---

# Mettre la documentation à jour

Fichiers modifiés :

!`git status --short`

Dossier demandé : « $ARGUMENTS ».

1. …
2. …
```

| Élément | Ce qu'il fait |
|---|---|
| `description` | Les mots de l'équipe : Claude s'en sert pour lancer le skill seul |
| `` !`git status --short` `` | Exécuté avant que Claude lise le skill : il reçoit la liste des fichiers, pas la consigne de la chercher |
| `$ARGUMENTS` | Remplacé par ce que vous tapez après `/documenter` |

Écrivez les étapes avec les règles du module 1 : une consigne par phrase, à l'impératif, la raison quand elle n'est pas évidente.

Pour `/refactorer`, ajoutez dans l'en-tête `disable-model-invocation: true` : Claude ne doit pas le lancer seul.

Si votre skill a besoin d'un script, mettez-le dans le dossier du skill et appelez-le par `${CLAUDE_SKILL_DIR}`, comme `/verifier` au TP 2.

Relancez `claude` et tapez `/`. **Vous devez voir** : votre skill dans la liste.

## Étape 3 · Essayer (8 min)

### Pour `/documenter`

Le patch `jour2/tp1-prompts/changement.patch` doit être appliqué (`git diff --stat` montre `src/routes/tickets.ts`). Sinon, depuis la racine du dépôt :

```bash
git apply jour2/tp1-prompts/changement.patch
```

Dans Claude :

```text
/documenter src/routes
```

**Vous devez voir** : `docs/API.md` complété pour la nouvelle route, sans réécriture du reste, et une section « À vérifier par un humain ».

Regardez le diff de la doc : `git diff docs/`. Il doit se relire en deux minutes.

### Pour `/refactorer`

Dans une session neuve :

```text
/refactorer src/services/penalite.ts
```

**Vous devez voir**, dans l'ordre :

1. `npm test` lancé, tout vert.
2. La couverture de `penalite.ts` mesurée : 78 %, sous le seuil.
3. Des tests de caractérisation écrits : ils décrivent ce que fait le code aujourd'hui.
4. Un plan, une ligne par pas. **Claude s'arrête et attend votre accord.** `git status` : `src/` n'a pas bougé.

Répondez « Je valide le plan ». Il applique les pas un par un, `npm test` après chacun, puis fait le bilan.

À la fin, annulez la refactorisation pour garder un projet propre :

```bash
git restore src/services/penalite.ts
git status --short
```

Supprimez les fichiers de test ajoutés (en `??` dans `git status`).

## Étape 4 · Relire (5 min)

Votre voisin ouvre votre `SKILL.md` et répond aux huit questions de `huit-questions.md`. Pour chaque « non », une correction.

Puis la mesure : la même tâche dans deux sessions neuves, une fois avec le skill, une fois en demande libre (« mets la doc de src/routes à jour »). Comparez.

## C'est réussi quand

- Votre skill est relu par quelqu'un d'autre, et corrigé.
- Vous savez ce qu'il apporte par rapport à une demande libre.
- Pour `/refactorer` : Claude s'est arrêté sur le plan avant de toucher au code.

## Bon à savoir

- **Les deux « 483 ».** `tickets/483.md` est la recherche par titre. Le ticket 483 de la base (« Arrondi de TVA sur les avoirs ») est un autre ticket, que vous verrez au TP 5.
- **`git status` plutôt que `git diff main...HEAD`.** La seconde commande ne voit que les commits d'une branche. Tant que vos changements ne sont pas commités, elle ne renvoie rien. Et sur votre forge, la branche principale s'appelle peut-être `master` ou `develop`.
- **Le hook `Stop` du projet** relance les tests à la fin de chaque réponse. Une refactorisation qui casse un test est arrêtée là.

## Sur votre projet

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

- **Cas de test** : un skill qui lit les critères d'acceptation d'un ticket (« étant donné, quand, alors ») et écrit un cas par critère, dans votre format. Les points encore ouverts vont dans une liste à part, pas dans des cas inventés. Le guide : [`alpha3i/jour2/module2-tp3-skills/cas-de-test/SKILL.md`](../../alpha3i/jour2/module2-tp3-skills/cas-de-test/SKILL.md).
- **Cahier des charges, spécifique ERP** : un skill qui part de votre gabarit, pose les questions qui manquent, puis écrit. Le guide : [`alpha3i/jour2/module2-tp3-skills/`](../../alpha3i/jour2/module2-tp3-skills/).
- **Une charte à suivre** : joignez-la comme fichier annexe du skill, plutôt que de la résumer dans `SKILL.md`. Par exemple la charte-cimag19.
