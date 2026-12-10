# Jour 1 · TP 4 · Écrire le skill /verifier (35 min)

## Ce que vous allez faire

Écrire un skill qui vérifie vos changements avant un commit, le lancer, puis mesurer ce qu'il apporte par rapport à une demande libre.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Écrire (15 min) | Vous créez `SKILL.md` : une description, le diff injecté, quatre étapes | `/skills` le liste |
| 2. Éprouver (10 min) | Vous le lancez par `/verifier`, puis par une phrase | Il trouve les trois défauts ; il se déclenche seul |
| 3. Mesurer (10 min) | La même demande sans le skill | Ce que le skill apporte en plus |

## Point de départ : au choix

- **Sur HelpDesk** : commitez d'abord votre travail des TP précédents. Puis, depuis la racine du dépôt :

  ```bash
  git apply jour1/tp4-skill-verifier/changement.patch
  ```

  Ce changement ajoute une recherche de tickets (`GET /tickets/recherche?q=`). Il contient au moins trois défauts. Ne les cherchez pas à la main : c'est le skill qui doit les trouver.

- **Sur votre projet** :
  - **AutoTest** : un `/verifier` adapté au service d'agents. Le guide : [`alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md`](../../alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md).
  - **Le portage Delphi** : un skill de portage, à confronter au vôtre. Le guide : [`alpha3i/jour1/module4-tp4-skill/portage/portage/SKILL.md`](../../alpha3i/jour1/module4-tp4-skill/portage/portage/SKILL.md).

  Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## Étape 1 · Écrire (15 min)

Créez le fichier `helpdesk/.claude/skills/verifier/SKILL.md`. Il a deux parties.

**L'en-tête**, entre deux lignes `---` (la première ligne du fichier doit être `---`) :

```markdown
---
name: verifier
description: Vérifie le code modifié avant un commit : linter, règles de GUIDELINES.md, retours classés par gravité. À utiliser quand on demande de vérifier ou de relire ses changements.
---
```

La description dit **quand** utiliser le skill : c'est elle que Claude lit pour décider de le lancer seul.

**Le corps**, quatre étapes :

| Étape | Ce que le skill demande |
|---|---|
| 1. Ce qui a changé | Le diff, injecté par `` !`git diff HEAD` `` : la commande s'exécute avant que Claude lise le skill |
| 2. Le linter | `npx eslint` sur les fichiers modifiés |
| 3. La guideline | Comparer chaque changement aux règles de `GUIDELINES.md`, avec le numéro de la règle |
| 4. Les retours | Une liste : bloquant, à corriger, remarque. Puis une question : « Je corrige, ou vous corrigez ? » |

Dans Claude, tapez `/skills`.

**Vous devez voir** : `verifier` dans la liste.

## Étape 2 · Éprouver (10 min)

Lancez :

```text
/verifier
```

**Vous devez voir** : les trois défauts du tableau plus bas, chacun avec sa règle et sa ligne, puis la question finale. Aucun fichier n'est modifié avant votre réponse.

Puis ouvrez une session neuve (`/clear`) et écrivez seulement :

```text
vérifie mes changements
```

**Vous devez voir** : Claude lance le skill de lui-même. S'il ne le fait pas, voyez « Si le skill ne se déclenche pas ».

## Étape 3 · Mesurer (10 min)

Renommez le dossier `verifier` (par exemple `verifier.off`), ouvrez une session neuve, et demandez :

```text
vérifie mes changements avant le commit
```

Mettez les deux sorties côte à côte : défauts trouvés, règles citées, format.

En option, le plugin skill-creator rejoue des prompts de test avec et sans le skill et compare les résultats :

```text
/plugin install skill-creator@claude-plugins-official
Évalue mon skill /verifier
```

Pensez à renommer le dossier en `verifier` à la fin.

## C'est réussi quand

- Le skill trouve les trois défauts, et cite la règle de `GUIDELINES.md` et la ligne.
- Il termine par sa question et ne modifie aucun fichier avant votre réponse.
- Vous savez dire ce que le skill apporte par rapport à la demande libre.

## Les trois défauts

| Défaut | Qui le voit |
|---|---|
| Une variable inutilisée (`limite`) | Le linter |
| Du SQL dans la route, concaténé avec la saisie : injection (G1, G2, G3) | La guideline |
| Un `console.log`, qui écrit la recherche dans le journal (G5, G6) | La guideline |

En prime : la nouvelle route n'a pas de test (G7).

## Si le skill ne se déclenche pas

- `/skills` : est-il dans la liste ? Sinon, vérifiez le chemin, et que `---` est bien la première ligne.
- La description contient-elle les mots que vous employez : « vérifie », « relis », « avant le commit » ?
- Sous Windows, les commandes `` !`…` `` passent par Git Bash. Sans Git Bash : ajoutez `shell: powershell` dans l'en-tête.

## Exemple

`exemple/.claude/skills/verifier/SKILL.md`. Un exemple à adapter : chaque étape est une commande ou un fichier que vous pouvez remplacer.

## Sur votre projet

| Étape | Dans HelpDesk | Chez vous |
|---|---|---|
| Ce qui a changé | `git diff` | `glab mr diff`, `gh pr diff`, ou un serveur MCP |
| Le linter | ESLint | Votre linter. Sans linter : le compilateur (`tsc --noEmit`, `ng build`) |
| La guideline | `GUIDELINES.md` | Votre charte de programmation, une page de wiki exportée |
| Les retours | bloquant, à corriger, remarque | Votre vocabulaire, ce qui bloque une fusion chez vous |
