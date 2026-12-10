# Architecture de HelpDesk

Écrit à partir du code. À régénérer quand le code change.

## Les couches

```mermaid
flowchart LR
  Navigateur --> Route[routes/] --> Service[services/] --> Depot[depot/] --> Base[(SQLite en mémoire)]
  Route -. erreurs .-> Middleware[app.ts : ErreurMetier vers JSON]
```

| Couche | Dossier | Rôle |
|---|---|---|
| Routes | `src/routes/` | Lire la requête, appeler un service, renvoyer du JSON |
| Services | `src/services/` | Les règles métier : validation, retard, priorité, pénalités |
| Dépôt | `src/depot/` | Tout le SQL. `base.ts` ouvre la base et charge `schema.sql` puis `donnees.sql` |

Trajet de `GET /tickets` : `routes/tickets.ts` → `services/tickets.ts` (`listerTickets`) → `depot/tickets.ts` (`pageDeTickets`, `compterTickets`) → `depot/base.ts` (`tous`).

## Modèle de données

- `agents` : id, nom, email, actif
- `tickets` : id, titre, description, priorite, statut, agent_id, client, cree_le, clos_le

Priorités : basse, normale, haute, critique. Statuts : ouvert, en_cours, clos.

## Endpoints

| Méthode | Chemin | Service |
|---|---|---|
| GET | `/tickets` | `listerTickets` |
| GET | `/tickets/retard` | `listerTicketsEnRetard` |
| GET | `/tickets/:id` | `lireTicket` |
| POST | `/tickets` | `creerTicket` |
| POST | `/tickets/:id/assigner` | `assignerTicket` |
| POST | `/tickets/:id/cloturer` | `cloturerTicket` |
| DELETE | `/tickets/:id` | `supprimerTicket` |
| GET | `/agents` | (dépôt directement) |
| GET | `/clients/:client/penalites` | `calculerPenalites` |

## Règles métier

- Délais par priorité : 4 h, 8 h, 24 h, 72 h (`services/retard.ts`).
- Un ticket en retard monte d'un cran à l'affichage (`services/priorite.ts`).
- Un ticket clos ne se réassigne pas et ne se clôture pas deux fois (`services/tickets.ts`).

## Zones à risque

- `src/services/penalite.ts` : ancien, à moitié couvert par les tests. À refactoriser avec un filet de tests d'abord.
- `src/routes/tickets.ts` : un identifiant non numérique donne « Ticket NaN introuvable ».

## À vérifier par un humain

- Le supplément de 10 % des pénalités ne s'applique pas à la priorité normale : voulu ?
