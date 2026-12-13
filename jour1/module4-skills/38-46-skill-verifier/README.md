# Slides 38, 41, 45 et 46 · Le skill /verifier

Module 4 · Les skills. Le skill complet que les slides montrent par morceaux :
l'en-tête (slide 38), le diff injecté avant la lecture (slide 41), puis les
quatre étapes (slides 45 et 46). Tous les champs d'en-tête existants sont listés dans
le fichier, en commentaire.

## Où le mettre

| Emplacement | Pour qui |
|---|---|
| `.claude/skills/verifier/SKILL.md` | Ce projet, toute l'équipe (commité) |
| `~/.claude/skills/verifier/SKILL.md` | Vous, dans tous vos projets |
| `<plugin>/skills/verifier/SKILL.md` | Ceux qui installent le plugin, appelé `/<plugin>:verifier` |

Même nom à deux endroits : le personnel l'emporte sur celui du projet.

## Les variables utilisables dans le texte

| Variable | Contient |
|---|---|
| `$ARGUMENTS` | Tout ce qui suit `/verifier`. Si le texte ne l'utilise pas, il est ajouté à la fin |
| `$0`, `$1`… | Le 1er, le 2e argument |
| `$fichier` | L'argument nommé par `arguments: [fichier]` |
| `${CLAUDE_SKILL_DIR}` | Le dossier du skill : pour appeler un script rangé à côté |
| `${CLAUDE_SESSION_ID}` | L'identifiant de la session |
| `${CLAUDE_PROJECT_DIR}` | La racine du projet |

Un dollar littéral s'écrit `\$`.

## Injecter une commande

- Sur une ligne : `` !`git diff` ``. Le `!` doit commencer la ligne ou suivre une espace.
- Sur plusieurs lignes : un bloc de code ouvert par ` ```! `.
- Une commande qui échoue annule le lancement du skill.

## À essayer

1. Copiez `.claude/skills/verifier/` dans `helpdesk/`.
2. Modifiez un fichier de `src/`, puis tapez `/verifier`.
3. Retirez la ligne `allowed-tools` : Claude demande l'accord avant eslint.

Source : [Extend Claude with skills](https://code.claude.com/docs/en/skills).
