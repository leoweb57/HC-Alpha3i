# API HelpDesk

Dernière mise à jour : mars 2025.

Toutes les réponses sont en JSON. Une erreur a la forme `{ "erreur": "message" }`.

## Tickets

### GET /tickets

Liste les tickets. Paramètres : `statut` (`ouvert`, `en_cours`, `clos`), `page`, `parPage` (20 par défaut).

### GET /tickets/:id

Renvoie un ticket.

### POST /tickets

Crée un ticket. Corps : `titre`, `description`, `priorite`, `client`.

### POST /tickets/:id/cloturer

Clôture un ticket.

### DELETE /tickets/:id

Supprime un ticket. Réservé aux administrateurs.

## Agents

### GET /agents

Liste les agents du support.
