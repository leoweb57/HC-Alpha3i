import type { Priorite, Statut, Ticket } from '../types.js';
import { executer, tous, un } from './base.js';

const COLONNES = 'id, titre, description, priorite, statut, agent_id, client, cree_le, clos_le';

export function trouverTicket(id: number): Ticket | undefined {
  return un<Ticket>(`SELECT ${COLONNES} FROM tickets WHERE id = ?`, [id]);
}

export function compterTickets(statut?: Statut): number {
  const ligne = statut
    ? un<{ n: number }>('SELECT COUNT(*) AS n FROM tickets WHERE statut = ?', [statut])
    : un<{ n: number }>('SELECT COUNT(*) AS n FROM tickets');
  return ligne?.n ?? 0;
}

export function pageDeTickets(limite: number, decalage: number, statut?: Statut): Ticket[] {
  if (statut) {
    return tous<Ticket>(
      `SELECT ${COLONNES} FROM tickets WHERE statut = ? ORDER BY id LIMIT ? OFFSET ?`,
      [statut, limite, decalage],
    );
  }
  return tous<Ticket>(`SELECT ${COLONNES} FROM tickets ORDER BY id LIMIT ? OFFSET ?`, [
    limite,
    decalage,
  ]);
}

export function ticketsNonClos(): Ticket[] {
  return tous<Ticket>(`SELECT ${COLONNES} FROM tickets WHERE statut <> 'clos' ORDER BY id`);
}

export function ticketsDuClient(client: string): Ticket[] {
  return tous<Ticket>(`SELECT ${COLONNES} FROM tickets WHERE client = ? ORDER BY id`, [client]);
}

export function insererTicket(t: {
  titre: string;
  description: string;
  priorite: Priorite;
  client: string;
  cree_le: string;
}): number {
  return executer(
    'INSERT INTO tickets (titre, description, priorite, client, cree_le) VALUES (?, ?, ?, ?, ?)',
    [t.titre, t.description, t.priorite, t.client, t.cree_le],
  );
}

export function enregistrerAssignation(id: number, agentId: number): void {
  executer("UPDATE tickets SET agent_id = ?, statut = 'en_cours' WHERE id = ?", [agentId, id]);
}

export function effacerTicket(id: number): void {
  executer('DELETE FROM tickets WHERE id = ?', [id]);
}

export function enregistrerCloture(id: number, closLe: string): void {
  executer("UPDATE tickets SET statut = 'clos', clos_le = ? WHERE id = ?", [closLe, id]);
}
