<contexte>
Application de tickets de support. Le calcul des pénalités sert à la facturation :
une erreur fausse les factures des clients.
</contexte>

<regles>
- Un défaut de logique : un résultat faux pour une entrée possible.
- Le style, le nommage et le formatage ne sont pas des défauts de logique.
</regles>

<diff>
{{DIFF}}
</diff>

<exemples>
<exemple>[bloquant] penalite.ts:42 · le taux est appliqué deux fois quand le retard dépasse 30 jours</exemple>
<exemple>[remarque] tickets.ts:17 · la nouvelle branche n'a pas de test</exemple>
<exemple>[rien] Aucun défaut de logique.</exemple>
</exemples>

Quels sont les défauts de logique de ce diff ?
Réponds avec une ligne par défaut, dans le format des exemples, le plus grave d'abord.
