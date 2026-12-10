# TP 4 · Écrire le skill /verifier (35 min)

## Point de départ : au choix

### Sur HelpDesk

Commitez d'abord votre travail des TP précédents. Puis appliquez le changement fourni, depuis la racine du dépôt :

```bash
git apply jour1/tp4-skill-verifier/changement.patch
```

Il ajoute une recherche de tickets (`GET /tickets/recherche?q=`). Il contient au moins trois défauts. Ne les cherchez pas à la main.

### Sur votre projet

- **AutoTest** : un `/verifier` adapté au service d'agents. Le guide : [`alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md`](../../alpha3i/jour1/module4-tp4-skill/autotest/verifier/SKILL.md).
- **Le portage Delphi** : un skill de portage, à confronter au vôtre. Le guide : [`alpha3i/jour1/module4-tp4-skill/portage/portage/SKILL.md`](../../alpha3i/jour1/module4-tp4-skill/portage/portage/SKILL.md).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Écrire.** `helpdesk/.claude/skills/verifier/SKILL.md` : la description, le diff injecté avec `` !`git diff` ``, puis les quatre étapes (ce qui a changé, le linter, la guideline, les retours).
2. **Éprouver.** Lancez `/verifier`. Puis, dans une session neuve, écrivez « vérifie mes changements » : le skill se déclenche-t-il seul ?
3. **Mesurer.** Session neuve, sans le skill (renommez le dossier) : « vérifie mes changements avant le commit ». Comparez les deux sorties.
   En option, avec le plugin skill-creator, qui rejoue vos prompts de test avec et sans le skill et compare les résultats : `/plugin install skill-creator@claude-plugins-official`, puis « Évalue mon skill /verifier ».

## C'est réussi quand

- Le skill trouve les trois défauts, cite la règle de `GUIDELINES.md` et la ligne.
- Il termine par sa question et n'écrit aucun fichier avant votre réponse.
- Vous savez dire ce que le skill apporte par rapport à la demande libre.

## Les trois défauts

| Défaut | Qui le voit |
|---|---|
| Une variable inutilisée (`limite`) | Le linter |
| Du SQL dans la route, concaténé avec la saisie : injection (G1, G2, G3) | La guideline |
| Un `console.log`, qui écrit la recherche dans le journal (G5, G6) | La guideline |

En prime : la nouvelle route n'a pas de test (G7).

## Exemple

`exemple/.claude/skills/verifier/SKILL.md`. C'est un exemple à adapter : chaque étape est une commande ou un fichier que vous pouvez remplacer.

## Si le skill ne se déclenche pas

- `/skills` : est-il dans la liste ? Sinon, vérifiez le chemin et que `---` est bien la première ligne.
- La description contient-elle les mots que vous employez (« vérifie », « relis », « avant le commit ») ?
- Sous Windows, les commandes `` !`…` `` passent par Git Bash. Sans Git Bash : ajoutez `shell: powershell` dans l'en-tête.

## Sur votre projet

| Étape | Dans HelpDesk | Chez vous |
|---|---|---|
| Ce qui a changé | `git diff` | `glab mr diff`, `gh pr diff`, ou un serveur MCP |
| Le linter | ESLint | Votre linter. S'il n'y en a pas : le compilateur (`tsc --noEmit`, `ng build`) |
| La guideline | `GUIDELINES.md` | Votre charte de programmation, une page de wiki exportée |
| Les retours | bloquant, à corriger, remarque | Votre vocabulaire, ce qui bloque une fusion chez vous |
