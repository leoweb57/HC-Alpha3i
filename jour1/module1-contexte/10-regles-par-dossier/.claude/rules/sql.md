---
# Deux motifs : les fichiers SQL, et le code TypeScript du dépôt de données.
paths:
  - "**/*.sql"
  - "src/depot/**/*.ts"
---
# SQL

- Pas de SELECT * : nommer les colonnes.
- Toute requête passe par le dépôt de données (`src/depot/`).
- Une migration par changement de schéma, jamais de modification d'une migration déjà livrée.
- Paramètres liés (`?`), jamais de concaténation de chaînes dans une requête.
