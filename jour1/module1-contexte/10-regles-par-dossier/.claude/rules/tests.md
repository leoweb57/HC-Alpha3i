---
# Chargée quand Claude lit ou modifie un fichier qui correspond à l'un de ces motifs.
paths:
  - "tests/**/*.ts"
  - "**/*.test.ts"
  - "**/*.spec.ts"
---
# Tests

- Un test par comportement, nommé par la règle métier : « un ticket clos depuis 8 jours ne se rouvre pas ».
- Pas de dépendance à l'heure réelle : passez la date en paramètre.
- Ne modifie jamais un test existant pour le faire passer : signale-le.
