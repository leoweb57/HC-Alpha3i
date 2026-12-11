---
# Les sous-dossiers de .claude/rules/ servent à ranger : ils ne changent rien au chargement.
paths:
  - "src/app/**"
---
# Front Angular

- Composants autonomes (standalone), un composant par fichier.
- Les appels HTTP passent par un service, jamais depuis le composant.
- Pas de logique métier dans le template.
