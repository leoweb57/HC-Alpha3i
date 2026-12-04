import { PRIORITES, type Priorite, type Ticket } from '../types.js';
import { estEnRetard } from './retard.js';

/**
 * Priorité affichée aux agents : un ticket en retard monte d'un cran,
 * pour remonter dans leur file.
 */
export function prioriteEffective(ticket: Ticket, maintenant: Date = new Date()): Priorite {
  if (!estEnRetard(ticket, maintenant)) return ticket.priorite;
  return PRIORITES[PRIORITES.indexOf(ticket.priorite) + 1];
}
