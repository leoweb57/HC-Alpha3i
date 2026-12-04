---
paths:
  - "agent-service/src/**/*.ts"
---

# Service d'agents

- Chaque phase a sa liste d'outils (`OUTILS_PHASE`). Un outil de plus se justifie dans le message de commit.
- `permissionMode: "bypassPermissions"` tient parce que les hooks `gardeEcritures` et `gardeRedmine` gardent les écritures. Ne retire pas un hook sans retirer le mode.
- `strictMcpConfig` et `disableClaudeAiConnectors` restent activés : un connecteur claude.ai ajoute des dizaines d'outils au contexte et casse le cache.
- Un changement de prompt se fait dans `tools/standard_prompte.md`, pas dans le code.
