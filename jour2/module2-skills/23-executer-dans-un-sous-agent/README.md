# Slide 23 · Exécuter le skill dans un sous-agent

Module 2 · Isoler. Le skill `audit-doc` de la slide, complet.

## Ce que changent les trois champs

| Champ | Effet |
|---|---|
| `context: fork` | Le skill tourne dans un sous-agent : il lit tout ce qu'il faut, et seul son rapport revient dans la conversation |
| `agent: Explore` | Le sous-agent qui l'exécute. `Explore` est fourni par Claude Code, en lecture seule. Un agent de `.claude/agents/` marche aussi |
| `background: false` | La session attend le rapport. Par défaut (`true`), le sous-agent tourne en arrière-plan |

## Quand l'utiliser

Pour une tâche qui lit beaucoup et rend peu : un audit, une recherche dans
tout le code, une comparaison. Pas pour une tâche qui a besoin de la
conversation en cours : le sous-agent ne la voit pas.

## À essayer

Dans `helpdesk-jours2-3/`, copiez `.claude/skills/audit-doc/`, puis
`/audit-doc`. Regardez `/context` avant et après : la conversation n'a grossi
que du rapport.

Source : [Extend Claude with skills](https://code.claude.com/docs/en/skills).
