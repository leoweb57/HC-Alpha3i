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
3. Délègue à `testeur` : les tests de la spec et `docs/pipeline/$0/rapport-tests.md`.
4. <!-- À COMPLÉTER : le contrôle. Quel script, quel seuil ? Que faire en cas d'échec, et combien de fois ? -->
5. Lance `git status --short`, puis délègue à `relecteur` : la revue de ces fichiers, dans `docs/pipeline/$0/revue.md`.
   <!-- À COMPLÉTER : que faire d'un constat important, et combien de fois ? -->
6. <!-- À COMPLÉTER : le résumé final. Que doit-il afficher pour que /goal puisse juger ? -->

Un retour de trop : arrête-toi, et dis à quelle étape et pourquoi. Ne commite rien.
