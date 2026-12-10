# API HelpDesk

Toutes les réponses sont en JSON. Une erreur a la forme `{ "erreur": "message" }`.
Si le serveur est lancé avec `HELPDESK_TOKEN`, chaque requête porte l'en-tête `Authorization: Bearer <jeton>`.

## Tickets

| Méthode | Chemin | Rôle |
|---|---|---|
| GET | `/tickets` | Liste paginée. Paramètres : `statut`, `page` (1), `parPage` (10, 100 au plus) |
| GET | `/tickets/retard` | Les tickets non clos dont le délai est dépassé |
| GET | `/tickets/:id` | Un ticket, avec `en_retard` et `priorite_effective` |
| POST | `/tickets` | Crée un ticket. Corps : `titre`, `client`, `priorite`, `description` |
| POST | `/tickets/:id/assigner` | Assigne à un agent actif. Corps : `{ "agent_id": 1 }` |
| POST | `/tickets/:id/cloturer` | Clôture un ticket |
| DELETE | `/tickets/:id` | Supprime un ticket clos. Réponse 204 |

## Agents et clients

| Méthode | Chemin | Rôle |
|---|---|---|
| GET | `/agents` | Les agents du support |
| GET | `/clients/:client/penalites` | Pénalités de retard. Paramètre : `contrat` (`standard`, `premium`) |
