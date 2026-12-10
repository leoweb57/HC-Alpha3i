import type { Priorite, Ticket } from '../types.js';

/** Délai de prise en charge promis au client, en heures, selon la priorité. */
export const DELAIS_HEURES: Record<Priorite, number> = {
  critique: 4,
  haute: 8,
  normale: 24,
  basse: 72,
};

/** Un ticket non clos est en retard quand son délai est dépassé. */
export function estEnRetard(ticket: Ticket, maintenant: Date = new Date()): boolean {
  if (ticket.statut === 'clos') return false;
  const creeLe = new Date(ticket.cree_le);
  const heuresEcoulees = (maintenant.getTime() - creeLe.getTime()) / 3_600_000;
  return heuresEcoulees > DELAIS_HEURES[ticket.priorite];
}
