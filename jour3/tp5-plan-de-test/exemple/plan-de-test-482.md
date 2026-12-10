# Plan de test · ticket 482 · Rouvrir un ticket clos

## Couvert par les tests automatiques

- [x] CA1 · Clos depuis 2 jours, agent actif : 200, statut `en_cours`, `clos_le` vide
- [x] CA2 · Clos depuis 2 jours, agent inactif ou absent : statut `ouvert`, sans agent
- [x] CA3 · Clos depuis 8 jours : 409, « Délai de réouverture dépassé »
- [x] CA4 · Ticket non clos : 409
- [x] CA5 · Identifiant inconnu : 404
- [x] CA6 · Le journal reçoit `ticket_rouvert`, avec l'identifiant seulement

## À vérifier à la main

- [ ] CA7 · `docs/API.md` décrit la nouvelle route, avec ses codes d'erreur
- [ ] Un ticket rouvert réapparaît dans la liste de l'interface, avec le bon badge
- [ ] Un ticket rouvert puis clôturé une seconde fois : la date de clôture est la nouvelle

## À trancher

- [ ] Le délai : 7 jours calendaires, ou 168 heures ? Le code applique 168 heures (décision par défaut de la spec).

## Ajoutés après commentaires

- [ ] « Et un ticket clos il y a exactement 7 jours ? » : cas limite à ajouter aux tests
