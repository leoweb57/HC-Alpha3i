import { beforeEach, describe, expect, it } from 'vitest';
import { ouvrirBase } from '../src/depot/base.js';
import {
  assignerTicket,
  cloturerTicket,
  creerTicket,
  lireTicket,
  listerTickets,
  supprimerTicket,
} from '../src/services/tickets.js';

beforeEach(async () => {
  await ouvrirBase();
});

describe('création', () => {
  it('crée un ticket ouvert, de priorité normale par défaut', () => {
    const ticket = creerTicket({ titre: 'Imprimante en panne', client: 'Garage Lemoine' });
    expect(ticket.statut).toBe('ouvert');
    expect(ticket.priorite).toBe('normale');
    expect(ticket.agent_id).toBeNull();
  });

  it('refuse un titre trop court', () => {
    expect(() => creerTicket({ titre: 'ab', client: 'Garage Lemoine' })).toThrow(/3 caractères/);
  });

  it('refuse une priorité inconnue', () => {
    expect(() =>
      creerTicket({ titre: 'Un titre', client: 'Garage Lemoine', priorite: 'urgente' }),
    ).toThrow(/Priorité/);
  });
});

describe('liste et pagination', () => {
  it('la page 1 commence au premier ticket', () => {
    const page = listerTickets({ page: 1, parPage: 10 });
    expect(page.total).toBe(25);
    expect(page.tickets.map((t) => t.id)).toEqual([
      460, 461, 462, 463, 464, 465, 466, 467, 468, 469,
    ]);
  });

  it('filtre par statut', () => {
    const page = listerTickets({ statut: 'clos', parPage: 100, page: 1 });
    expect(page.total).toBe(7);
  });

  it('refuse un statut inconnu', () => {
    expect(() => listerTickets({ statut: 'perdu' })).toThrow(/Statut inconnu/);
  });
});

describe('assignation et clôture', () => {
  it('assigne un ticket à un agent actif et le passe en cours', () => {
    const ticket = assignerTicket(460, 1);
    expect(ticket.agent_id).toBe(1);
    expect(ticket.statut).toBe('en_cours');
  });

  it('refuse un agent inactif', () => {
    expect(() => assignerTicket(460, 4)).toThrow(/inactif/);
  });

  it('clôture un ticket et date la clôture', () => {
    const maintenant = new Date('2026-12-14T10:00:00Z');
    cloturerTicket(461, maintenant);
    const ticket = lireTicket(461);
    expect(ticket.statut).toBe('clos');
    expect(ticket.clos_le).toBe('2026-12-14T10:00:00.000Z');
  });

  it('refuse de clôturer deux fois', () => {
    expect(() => cloturerTicket(467)).toThrow(/déjà clos/);
  });
});

describe('suppression', () => {
  it('supprime un ticket clos', () => {
    supprimerTicket(467);
    expect(() => lireTicket(467)).toThrow(/introuvable/);
  });

  it('refuse de supprimer un ticket qui n’est pas clos', () => {
    expect(() => supprimerTicket(460)).toThrow(/clos/);
  });
});
