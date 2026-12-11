# Slide 50 · Anatomie d'un sous-agent

Module 5 · Les sous-agents. Le relecteur de la slide, avec tous les champs
d'en-tête existants listés en commentaire dans le fichier.

## Ce qu'il faut retenir

- **Le sous-agent ne voit pas votre conversation.** Il reçoit la consigne que
  Claude lui écrit, plus `CLAUDE.md`. D'où l'étape 1 du fichier : s'il manque
  les fichiers à relire, il le dit au lieu d'inventer.
- **`tools` borne ce qu'il peut faire.** En lecture seule, un relecteur ne
  « corrige » rien en douce.
- **Il rend un résumé.** Seul ce résumé revient dans votre session : c'est ce
  qui garde votre contexte propre.

## Où le mettre

Si deux fichiers portent le même nom, le premier de cette liste l'emporte :

1. les réglages gérés de l'organisation ;
2. l'option `--agents` de la ligne de commande ;
3. `.claude/agents/` du projet ;
4. `~/.claude/agents/`, pour tous vos projets ;
5. le dossier `agents/` d'un plugin.

## À essayer

1. Copiez `.claude/agents/relecteur.md` dans `helpdesk/`.
2. Modifiez un fichier, puis demandez : « fais relire mes changements par le relecteur ».
3. Tapez `/agents` pour voir la liste et modifier l'agent.

Source : [Create custom subagents](https://code.claude.com/docs/en/sub-agents).
