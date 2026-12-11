# Slide 69 · Rappeler l'essentiel après `/compact`

Module 6 · Aller plus loin avec les hooks. Après un `/compact`, la conversation
est remplacée par un résumé, et une consigne donnée en cours de route peut s'y
perdre. Ce hook la remet dans le contexte, à chaque fois.

## Comment ça marche

- `SessionStart` se déclenche au démarrage d'une session, et aussi après un
  résumé.
- Le `matcher` dit quand : `startup` (lancement), `resume` (reprise),
  `clear` (après `/clear`), `compact` (après un résumé, manuel ou automatique),
  `fork`.
- Pour ce hook, ce que le script écrit sur stdout est ajouté au contexte de
  Claude. Ici, `cat` suffit.

Pour un rappel qui dépend de l'état du projet, un script peut écrire la
branche courante, le ticket en cours, les derniers commits :

```json
"command": "git -C \"$CLAUDE_PROJECT_DIR\" log --oneline -5"
```

## À essayer

1. Copiez `.claude/` dans `helpdesk/`.
2. Travaillez un moment, puis tapez `/compact`.
3. Demandez : « quelles sont les consignes en cours ? »

Source : [Hooks reference](https://code.claude.com/docs/en/hooks).
