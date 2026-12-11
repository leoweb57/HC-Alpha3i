# Slide 10 · Un dossier de règles, pas un gros fichier

Module 1 · Le contexte du projet. Ce dossier montre un projet dont les consignes sont découpées : un `CLAUDE.md` court, et des règles dans `.claude/rules/`, chargées seulement quand elles servent.

## Ce qu'il y a ici

| Fichier | Quand Claude le lit |
|---|---|
| `CLAUDE.md` | Au lancement de chaque session, toujours |
| `.claude/rules/git.md` | Au lancement : pas de `paths` dans son en-tête |
| `.claude/rules/tests.md` | Quand Claude touche un fichier de test |
| `.claude/rules/sql.md` | Quand Claude touche un fichier `.sql` ou le dépôt de données |
| `.claude/rules/front/angular.md` | Quand Claude touche `src/app/` |
| `.claude/rules/legacy/delphi.md` | Quand Claude touche un fichier `*.pas` |

Vos règles personnelles, valables dans tous vos projets, vont dans `~/.claude/rules/`, avec le même format.

## Le format d'une règle

Un fichier Markdown. L'en-tête YAML est facultatif :

- **sans en-tête** : la règle est chargée au lancement, comme `CLAUDE.md` ;
- **avec `paths`** : la règle est chargée quand Claude lit ou modifie un fichier qui correspond à l'un des motifs (globs : `**` pour « n'importe quel sous-dossier », `*` pour « n'importe quel nom »).

## À essayer

1. Copiez `.claude/` et `CLAUDE.md` dans un projet de test.
2. Lancez `claude` et demandez une requête qui liste les tickets ouverts, dans `src/depot/` : elle nomme ses colonnes et passe des paramètres liés, comme le demande `sql.md`.

Les règles sont des exemples : remplacez-les par les vôtres.
