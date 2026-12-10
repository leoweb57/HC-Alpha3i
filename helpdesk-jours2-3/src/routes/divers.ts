import { Router } from 'express';
import { listerAgents } from '../depot/agents.js';
import { ticketsDuClient } from '../depot/tickets.js';
import { calculerPenalites } from '../services/penalite.js';

export const routesDivers = Router();

routesDivers.get('/agents', (_req, res) => {
  res.json(listerAgents());
});

routesDivers.get('/clients/:client/penalites', (req, res) => {
  const contrat = req.query.contrat === 'premium' ? 'premium' : 'standard';
  res.json(calculerPenalites(ticketsDuClient(req.params.client), contrat, new Date()));
});
