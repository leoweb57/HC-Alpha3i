---
name: livrer
description: Mène un ticket de la spec à la revue, en déléguant à quatre agents.
argument-hint: "<ticket>"
disable-model-invocation: true
---

# Livrer le ticket $0

Tu tiens le plan. Tu n'écris ni code, ni test, ni revue : tu délègues, tu lances les scripts, tu comptes.
Dans chaque délégation, donne le numéro du ticket et le chemin des fichiers à lire. Un agent ne voit pas cette conversation.

1. Délègue à `regles` : la spec du ticket $0, dans `docs/pipeline/$0/SPEC.md`.
   Si la spec commence par une contradiction du ticket, arrête-toi et affiche-la.
2. Délègue à `dev` : implémenter `docs/pipeline/$0/SPEC.md`.
   Puis lance `git diff --name-only -- tests/` et affiche la sortie : elle doit être vide. Sinon, arrête-toi et dis quel fichier a été touché.
3. Délègue à `testeur` : les tests de la spec et `docs/pipeline/$0/rapport-tests.md`.
4. Lance `npm test`, puis `node scripts/couverture.mjs --seuil 80 --modifies`. Affiche les deux sorties.
   Un échec : retour à l'étape 3 avec la sortie, deux fois au plus.
   Si un test rouge vient du code : retour à l'étape 2 avec le test en cause, une fois.
5. Lance `git status --short`, puis délègue à `relecteur` : la revue de ces fichiers, dans `docs/pipeline/$0/revue.md`.
   Affiche la première ligne de la revue. Un constat important : retour à l'étape 2 avec le constat, une fois, puis étapes 4 et 5.
6. Affiche le résumé : les fichiers modifiés, la dernière sortie du script de couverture, le nombre de constats importants, les points « À CONFIRMER » de la spec.

Un retour de trop : arrête-toi, et dis à quelle étape et pourquoi. Ne commite rien.
