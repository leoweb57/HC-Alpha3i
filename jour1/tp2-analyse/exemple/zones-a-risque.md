# Zones à risque

1. **`src/services/priorite.ts`** : la montée d'un cran n'a pas de borne. Un ticket critique en retard n'a plus de priorité (`undefined`). La couverture du fichier est de 100 % : la ligne est exécutée, mais aucun test ne vérifie ce cas. C'est le bug caché du TP 3.
2. **`src/services/penalite.ts`** : une fonction de 60 lignes, trois blocs presque identiques, des montants en dur. À peine plus de la moitié des lignes sont couvertes. Le supplément de 10 % pour un ticket sans agent ne s'applique pas à la priorité normale : oubli ou règle ? Le code ne le dit pas.
3. **`src/services/retard.ts`** : le calcul compare des heures d'horloge, pas des durées. Un test échoue déjà là-dessus.
4. **`src/routes/tickets.ts`** : `Number(req.params.id)` accepte n'importe quoi. Un identifiant non numérique donne « Ticket NaN introuvable ».
