# Slide 26 · Un skill de documentation

Module 2 · Documentation. Le skill `/documenter` du TP 2 bis de mardi, complet,
avec son gabarit.

| Fichier | Rôle |
|---|---|
| `.claude/skills/documenter/SKILL.md` | Les étapes |
| `.claude/skills/documenter/gabarit-doc.md` | La structure attendue d'une page de doc |

## Les choix de ce skill

- **Les fichiers modifiés sont injectés** (`` !`git status --short` ``) : Claude
  sait d'emblée quoi documenter.
- **`$ARGUMENTS`** : un dossier à documenter, ou rien (les fichiers modifiés).
- **« N'écris que ce que le code prouve »** : la doc suit le code, pas les
  intentions.
- **« Mets à jour, ne réécris pas »** : le diff de doc reste relisible.
- **« À vérifier par un humain »** en fin de page : ce que Claude n'a pas pu
  prouver est signalé, pas inventé.
- **Pas de `disable-model-invocation`** : Claude peut le proposer de lui-même
  après un changement de route, grâce à la description.

## À essayer

Dans `helpdesk-jours2-3/`, modifiez une route, puis `/documenter src/routes`.

Le même skill se trouve dans `tp2bis-skills-doc-refacto/exemple/`.
