# Jour 3 · Module 2 · TP 2 — Ticket #5589, page « liste des incidents » : avant de lancer le pipeline

Le cahier des charges (v0) donne la matière de chaque agent. Il laisse aussi huit points ouverts : le pipeline ne les tranchera pas pour vous.

| Étape | Ce que donne le cahier des charges | À trancher avant de lancer |
|---|---|---|
| Règles | Trois niveaux : incident, analyse, action. Douze critères d'acceptation | Les huit points ouverts : filtres, pagination… |
| Maquette | Arborescence dépliable, zone de filtres, colonnes par niveau | Les colonnes, à faire valider. La maquette du 23/10 est à joindre |
| Code | Une page Angular à créer ; la page de détail et l'endpoint existent | L'endpoint rend-il une liste ? Sinon, le périmètre change |
| Tests | CA1 à CA12, déjà écrits « étant donné, quand, alors » | Un test par critère décidé, pas par critère ouvert |
| Revue, doc | Le périmètre et le hors périmètre sont écrits | Rien hors du périmètre |

## Les adaptations par rapport au pipeline HelpDesk

- L'agent `regles` lit le cahier des charges et vos règles Angular (la charte CIMAG 19). Il marque chaque point ouvert « À CONFIRMER » et s'arrête s'il en reste : pour ce ticket, mieux vaut un arrêt qu'une décision par défaut.
- Un agent `maquette` en plus : une page HTML statique, à valider par une personne avant l'agent `dev`. C'est un contrôle fait par une personne.
- L'agent `testeur` écrit un test par critère d'acceptation décidé. Le contrôle de couverture utilise votre commande de test Angular.
- La condition de fin : votre commande de test sort en 0 ; la revue n'a aucun constat important ; aucun fichier hors du périmètre du ticket n'est modifié (`git diff --name-only`).
