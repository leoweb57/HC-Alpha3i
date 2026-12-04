---
paths:
  - "**/*.sql"
  - "src/depot/**/*.ts"
---

# SQL

- Pas de `SELECT *` : nommer les colonnes.
- Toute requête passe par le dépôt de données, dans `src/depot/`.
- Les valeurs passent en paramètres (`?`), jamais par concaténation.
- Un changement de schéma modifie `schema.sql` et `donnees.sql` dans le même commit.
