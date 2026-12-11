# Slide 9 · Anatomie d'un prompt réutilisable

Module 1 · Les prompts. Le prompt de la slide, rangé dans un fichier, et un
script qui le remplit avec le vrai diff.

## Les cinq parties du prompt

| Partie | Dans `relire-penalites.md` | Pourquoi |
|---|---|---|
| Le contexte | « touche le calcul des pénalités… fausse les factures » | Claude juge la gravité d'après l'enjeu |
| La tâche | « liste les défauts de logique » | Un verbe, un objet |
| Les données | `<diff>…</diff>` | Séparées des consignes : un diff ne se lit pas comme une consigne |
| Les limites | « ni le style ni le nommage », « aucun fichier » | Ce qu'on ne veut pas, dit explicitement |
| Le format | « fichier, ligne, cas qui échoue », « dis-le en une phrase » | Un retour qu'on peut vérifier, et une sortie prévue quand il n'y a rien |

## Le rendre réutilisable

- **Un fichier**, versionné avec le code : on l'améliore comme du code.
- **Un emplacement à remplir** (`{{DIFF}}`) : `lancer.sh` y met le diff.
- Mardi, module 2, le même prompt devient un skill, avec `$ARGUMENTS` et
  `` !`git diff` `` à la place du script.

## À essayer

Dans `helpdesk-jours2-3/`, sur une branche qui modifie `penalite.ts` :
`bash ../jour2/module1-prompts/09-prompt-reutilisable/lancer.sh main`.
