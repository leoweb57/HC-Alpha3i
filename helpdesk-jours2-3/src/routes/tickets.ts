import { Router } from 'express';
import {
  assignerTicket,
  cloturerTicket,
  creerTicket,
  lireTicket,
  listerTickets,
  listerTicketsEnRetard,
  supprimerTicket,
} from '../services/tickets.js';

export const routesTickets = Router();

function entier(valeur: unknown): number | undefined {
  return valeur === undefined ? undefined : Number(valeur);
}

routesTickets.get('/', (req, res) => {
  const { statut, page, parPage } = req.query;
  res.json(
    listerTickets({
      statut: typeof statut === 'string' ? statut : undefined,
      page: entier(page),
      parPage: entier(parPage),
    }),
  );
});

routesTickets.get('/retard', (_req, res) => {
  res.json(listerTicketsEnRetard());
});

routesTickets.get('/:id', (req, res) => {
  res.json(lireTicket(Number(req.params.id)));
});

routesTickets.post('/', (req, res) => {
  res.status(201).json(creerTicket(req.body ?? {}));
});

routesTickets.post('/:id/assigner', (req, res) => {
  res.json(assignerTicket(Number(req.params.id), Number(req.body?.agent_id)));
});

routesTickets.post('/:id/cloturer', (req, res) => {
  res.json(cloturerTicket(Number(req.params.id)));
});

routesTickets.delete('/:id', (req, res) => {
  supprimerTicket(Number(req.params.id));
  res.status(204).end();
});
