import type { Ticket } from '../types.js';

// Pénalités de retard dues au client, selon son contrat.
// Module ancien, écrit en plusieurs fois : c'est le candidat à la refactorisation.

export function calculerPenalites(tickets: Ticket[], contrat: string, maintenant: Date) {
  let total = 0;
  const details: { ticket_id: number; montant: number }[] = [];
  for (let i = 0; i < tickets.length; i++) {
    const t = tickets[i];
    let m = 0;
    let fin;
    if (t.clos_le != null) {
      fin = new Date(t.clos_le).getTime();
    } else {
      fin = maintenant.getTime();
    }
    if (t.priorite == 'critique') {
      const h = (fin - new Date(t.cree_le).getTime()) / 3600000 - 4;
      if (h > 0) {
        m = Math.ceil(h) * 50;
        if (m > 1000) {
          m = 1000;
        }
        if (contrat == 'premium') {
          m = m * 1.5;
        }
        if (t.agent_id == null) {
          m = m + m * 0.1;
        }
      }
    } else if (t.priorite == 'haute') {
      const h = (fin - new Date(t.cree_le).getTime()) / 3600000 - 8;
      if (h > 0) {
        m = Math.ceil(h) * 20;
        if (m > 400) {
          m = 400;
        }
        if (contrat == 'premium') {
          m = m * 1.5;
        }
        if (t.agent_id == null) {
          m = m + m * 0.1;
        }
      }
    } else if (t.priorite == 'normale') {
      const h = (fin - new Date(t.cree_le).getTime()) / 3600000 - 24;
      if (h > 0) {
        m = Math.ceil(h) * 5;
        if (m > 100) {
          m = 100;
        }
        if (contrat == 'premium') {
          m = m * 1.5;
        }
      }
    } else {
      // basse : pas de pénalité
      m = 0;
    }
    if (m > 0) {
      m = Math.round(m * 100) / 100;
      details.push({ ticket_id: t.id, montant: m });
      total = total + m;
    }
  }
  if (total > 5000) {
    total = 5000;
  }
  return { total: Math.round(total * 100) / 100, details: details };
}
