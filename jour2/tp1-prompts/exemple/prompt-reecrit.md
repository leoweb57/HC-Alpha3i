# Le prompt réécrit

```text
Je vais commiter le changement ci-dessous sur HelpDesk. Relis-le avant, pour que la revue
de l'équipe ne porte que sur le fond : je veux les vrais problèmes, pas une liste de préférences.

<perimetre>
Relis uniquement les lignes modifiées du diff. Ouvre un autre fichier seulement pour comprendre
une ligne modifiée. Les règles de l'équipe sont dans GUIDELINES.md.
</perimetre>

<gravites>
- bloquant : un bug, une faille, une règle d'architecture violée (G1 à G4)
- à corriger : une autre règle de la guideline, une erreur du linter
- remarque : une amélioration possible. Deux au plus.
</gravites>

<exemples>
<exemple>
Bon constat :
bloquant — src/routes/agents.ts:14 — le SQL est dans la route — G1
</exemple>
<exemple>
Constat à ne pas faire (préférence, aucune règle) :
remarque — src/services/tickets.ts:40 — je préférerais un switch
</exemple>
<exemple>
Cas limite : un nom de variable en anglais dans du code technique n'est pas un écart à G9,
qui ne vise que le vocabulaire du métier.
</exemple>
</exemples>

<format>
Une ligne par constat, le plus grave d'abord :
gravité — fichier:ligne — le problème — la règle
Si tu n'as rien trouvé dans une gravité, ne l'invente pas. Termine par une phrase : commitable ou non.
</format>

<diff>
[coller ici la sortie de git diff]
</diff>

Quels sont les problèmes de ce diff ?
```

## Ce qui a changé

| Avant | Après |
|---|---|
| « Dis-moi si c'est bien » | La raison : préparer la revue de l'équipe |
| « Vérifie TOUT » | Un périmètre : les lignes modifiées |
| « NE RATE AUCUN BUG » | Des gravités définies, sans majuscules |
| Aucun exemple | Trois exemples variés, dont un à ne pas suivre |
| Aucune forme | Un format, et le droit de ne rien trouver |
| Le code « regardé » | Le diff joint, la question à la fin |
