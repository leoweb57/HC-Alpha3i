import { trouverAgent } from '../depot/agents.js';
import {
  compterTickets,
  effacerTicket,
  enregistrerAssignation,
  enregistrerCloture,
  insererTicket,
  pageDeTickets,
  ticketsNonClos,
  trouverTicket,
} from '../depot/tickets.js';
import { journal } from '../journal.js';
import {
  ErreurMetier,
  PRIORITES,
  STATUTS,
  type Priorite,
  type Statut,
  type Ticket,
} from '../types.js';
import { prioriteEffective } from './priorite.js';
import { estEnRetard } from './retard.js';

export interface TicketAffiche extends Ticket {
  en_retard: boolean;
  priorite_effective: Priorite;
}

export interface PageDeTickets {
  tickets: TicketAffiche[];
  total: number;
  page: number;
  parPage: number;
}

function afficher(ticket: Ticket, maintenant: Date): TicketAffiche {
  return {
    ...ticket,
    en_retard: estEnRetard(ticket, maintenant),
    priorite_effective: prioriteEffective(ticket, maintenant),
  };
}

export function listerTickets(
  options: { statut?: string; page?: number; parPage?: number } = {},
  maintenant: Date = new Date(),
): PageDeTickets {
  const page = options.page ?? 1;
  const parPage = options.parPage ?? 10;
  if (!Number.isInteger(page) || page < 1) throw new ErreurMetier(400, 'Page invalide.');
  if (!Number.isInteger(parPage) || parPage < 1 || parPage > 100) {
    throw new ErreurMetier(400, 'Taille de page invalide : entre 1 et 100.');
  }
  if (options.statut && !STATUTS.includes(options.statut as Statut)) {
    throw new ErreurMetier(400, `Statut inconnu : ${options.statut}.`);
  }
  const statut = options.statut as Statut | undefined;
  const decalage = (page - 1) * parPage;
  return {
    tickets: pageDeTickets(parPage, decalage, statut).map((t) => afficher(t, maintenant)),
    total: compterTickets(statut),
    page,
    parPage,
  };
}

export function lireTicket(id: number, maintenant: Date = new Date()): TicketAffiche {
  const ticket = trouverTicket(id);
  if (!ticket) throw new ErreurMetier(404, `Ticket ${id} introuvable.`);
  return afficher(ticket, maintenant);
}

export function creerTicket(
  saisie: { titre?: unknown; description?: unknown; priorite?: unknown; client?: unknown },
  maintenant: Date = new Date(),
): TicketAffiche {
  const titre = typeof saisie.titre === 'string' ? saisie.titre.trim() : '';
  const client = typeof saisie.client === 'string' ? saisie.client.trim() : '';
  const description = typeof saisie.description === 'string' ? saisie.description : '';
  const priorite = (saisie.priorite ?? 'normale') as Priorite;
  if (titre.length < 3) throw new ErreurMetier(400, 'Le titre fait au moins 3 caractères.');
  if (!client) throw new ErreurMetier(400, 'Le client est obligatoire.');
  if (!PRIORITES.includes(priorite)) throw new ErreurMetier(400, 'Priorité inconnue.');
  const id = insererTicket({
    titre,
    description,
    priorite,
    client,
    cree_le: maintenant.toISOString(),
  });
  journal('ticket_cree', { id, priorite });
  return lireTicket(id, maintenant);
}

export function assignerTicket(id: number, agentId: number): TicketAffiche {
  const ticket = lireTicket(id);
  if (ticket.statut === 'clos') throw new ErreurMetier(409, 'Un ticket clos ne se réassigne pas.');
  const agent = trouverAgent(agentId);
  if (!agent || !agent.actif) throw new ErreurMetier(400, 'Agent inconnu ou inactif.');
  enregistrerAssignation(id, agentId);
  journal('ticket_assigne', { id, agent_id: agentId });
  return lireTicket(id);
}

export function cloturerTicket(id: number, maintenant: Date = new Date()): TicketAffiche {
  const ticket = lireTicket(id);
  if (ticket.statut === 'clos') throw new ErreurMetier(409, 'Ticket déjà clos.');
  enregistrerCloture(id, maintenant.toISOString());
  journal('ticket_clos', { id });
  return lireTicket(id);
}

/** Seul un ticket clos se supprime : un ticket en cours garde sa trace. */
export function supprimerTicket(id: number): void {
  const ticket = lireTicket(id);
  if (ticket.statut !== 'clos')
    throw new ErreurMetier(409, 'Seul un ticket clos peut être supprimé.');
  effacerTicket(id);
  journal('ticket_supprime', { id });
}

export function listerTicketsEnRetard(maintenant: Date = new Date()): TicketAffiche[] {
  return ticketsNonClos()
    .filter((t) => estEnRetard(t, maintenant))
    .map((t) => afficher(t, maintenant));
}
