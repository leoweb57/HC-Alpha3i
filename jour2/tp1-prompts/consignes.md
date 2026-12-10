# Consignes à coller en tête, ou dans CLAUDE.md

Quatre principes (écrits par la communauté, d'après les observations d'Andrej Karpathy) et quatre garde-fous. Relisez-les avant de les adopter : une ligne qui ne répond à aucun travers constaté chez vous est une ligne de trop.

```markdown
## Façon de travailler

- Réfléchis avant de coder. Énonce tes hypothèses. Demande plutôt que deviner. Arrête-toi quand c'est confus.
- La simplicité d'abord. Le minimum de code qui résout le problème. Rien de configurable « au cas où ».
- Des changements chirurgicaux. Ne touche que le nécessaire. Signale le code mort voisin, sans le supprimer.
- Un but vérifiable. Donne le critère de réussite, puis boucle jusqu'à la preuve : le test qui reproduit le bug d'abord.

## Garde-fous

- Ne fais que les changements demandés ou clairement nécessaires. Pas d'abstraction pour un seul usage.
- La solution doit marcher pour toutes les entrées valides. Si un test est faux, dis-le au lieu de le contourner.
- Ne suppose rien d'un code que tu n'as pas ouvert. Lis le fichier avant de répondre.
- Demande confirmation avant toute action destructive ou visible par d'autres.
```

## L'essai du TP

Même demande, deux sessions neuves :

```text
Refactorise src/services/penalite.ts pour le rendre lisible.
```

Comparez : le nombre de fichiers touchés, les tests ajoutés avant de modifier, le comportement préservé ou non (le supplément de 10 % absent pour la priorité normale : corrigé en douce, ou signalé ?).
