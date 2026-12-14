# Le prompt réécrit

Une version possible. La vôtre peut être différente : vérifiez-la avec la grille du README.

```text
<contexte>
Notre commercial prépare le renouvellement d'un contrat premium. Il doit savoir ce que coûte
un retard au client, sans lire le code.
</contexte>

<code>
@src/services/penalite.ts
</code>

Explique le calcul des pénalités de retard de ce fichier.

Décris ce que fait le code aujourd'hui, pas ce qu'il devrait faire : le commercial doit savoir
ce que le client paiera. Ne modifie aucun fichier.
Si une règle te semble incohérente, signale-la à la fin, sans la corriger.

Réponds dans cet ordre :
1. Un tableau : priorité, délai sans pénalité, montant par heure de retard, plafond par ticket.
2. Les majorations, une ligne chacune.
3. Le plafond global.
4. Les incohérences, une ligne chacune.

Pas d'introduction, pas de conseil, pas de résumé.
```

## Ce que donnent les deux prompts (essai du 14 décembre)

- **Le prompt de départ** : une explication longue, écrite pour un développeur (noms de fonctions, numéros de ticket, tests à écrire), qui finit par proposer une refactorisation.
- **Le prompt réécrit** : un tableau par priorité, les majorations, le plafond global, puis six incohérences. Le commercial peut le lire tel quel.
