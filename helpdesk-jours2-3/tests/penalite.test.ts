import { describe, expect, it } from 'vitest';
import { calculerPenalites } from '../src/services/penalite.js';
import type { Ticket } from '../src/types.js';

const maintenant = new Date('2026-12-14T12:00:00Z');

function ticket(partiel: Partial<Ticket>): Ticket {
  return {
    id: 1,
    titre: 'Un ticket',
    description: '',
    priorite: 'normale',
    statut: 'ouvert',
    agent_id: 1,
    client: 'Garage Lemoine',
    cree_le: '2026-12-14T08:00:00Z',
    clos_le: null,
    ...partiel,
  };
}

describe('pénalités de retard', () => {
  it('aucune pénalité dans les délais', () => {
    expect(calculerPenalites([ticket({})], 'standard', maintenant)).toEqual({
      total: 0,
      details: [],
    });
  });

  it('un ticket critique en retard de 2 heures coûte 100 €', () => {
    const t = ticket({ priorite: 'critique', cree_le: '2026-12-14T06:00:00Z' });
    expect(calculerPenalites([t], 'standard', maintenant).total).toBe(100);
  });

  it('un ticket de priorité basse ne coûte rien', () => {
    const t = ticket({ priorite: 'basse', cree_le: '2026-11-01T08:00:00Z' });
    expect(calculerPenalites([t], 'standard', maintenant).total).toBe(0);
  });
});
