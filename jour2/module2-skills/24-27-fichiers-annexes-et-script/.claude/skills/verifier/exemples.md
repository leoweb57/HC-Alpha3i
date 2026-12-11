# Exemples de retours

Un bon retour bloquant :
`src/routes/tickets.ts:37 — la saisie est concaténée dans le SQL : injection — G2`

Un retour à corriger :
`src/routes/tickets.ts:36 — console.log au lieu de journal — G5`

Un retour à ne pas faire : une préférence, sans règle.
`src/services/tickets.ts:40 — je préférerais un switch`

Un cas limite : un nom de variable en anglais dans du code technique n'est pas un écart à G9,
qui ne vise que le vocabulaire du métier.
