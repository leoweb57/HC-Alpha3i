# Slide 24 · Équipes d'agents : un chef, des coéquipiers

Module 2 · Plusieurs agents (3/5). Les deux temps de la slide : activer la
fonction, puis la demander en langage courant.

## 1. Activer

Les équipes d'agents sont expérimentales : il faut les activer, dans
`.claude/settings.json` (fichier ci-joint) ou dans votre environnement :

```bash
export CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1
```

## 2. Demander

`demande.md` est un exemple complet de demande, à coller dans la session. Pas
de syntaxe particulière : Claude crée l'équipe, la liste de tâches partagée, et
répartit le travail.

Ce que la demande précise, et pourquoi :

| Dans la demande | Pourquoi |
|---|---|
| Un domaine par coéquipier | Ils ne refont pas le même travail |
| Un fichier de sortie chacun | Le résultat ne dépend pas de la conversation |
| « Ils se signalent entre eux… » | C'est ce qui distingue une équipe de sous-agents : les coéquipiers se parlent |
| La synthèse par le chef | Un seul document à lire à la fin |
| « Personne ne modifie le code » | Une revue, pas une correction |

## Pendant le travail

- `↑` / `↓` puis `Entrée` : parler à un coéquipier.
- `Ctrl+T` : la liste des tâches.
- Un coéquipier charge `CLAUDE.md`, pas votre conversation : la demande doit se suffire.
- Trois à cinq coéquipiers. `/resume` ne les restaure pas, et une session n'a
  qu'une équipe.

Source : [Orchestrate teams of Claude Code sessions](https://code.claude.com/docs/en/agent-teams).
