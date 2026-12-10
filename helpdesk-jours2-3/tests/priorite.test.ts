import { describe, expect, it } from 'vitest';
import { prioriteEffective } from '../src/services/priorite.js';
import type { Ticket } from '../src/types.js';

const maintenant = new Date('2026-12-14T12:00:00Z');

function ticket(partiel: Partial<Ticket>): Ticket {
  return {
    id: 1,
    titre: 'Un ticket',
    description: '',
    priorite: 'normale',
    statut: 'ouvert',
    agent_id: null,
    client: 'Garage Lemoine',
    cree_le: '2026-12-14T11:00:00Z',
    clos_le: null,
    ...partiel,
  };
}

describe('priorité effective', () => {
  it('un ticket dans les temps garde sa priorité', () => {
    expect(prioriteEffective(ticket({ priorite: 'haute' }), maintenant)).toBe('haute');
  });

  it('un ticket en retard monte d’un cran', () => {
    const t = ticket({ priorite: 'haute', cree_le: '2026-12-13T12:00:00Z' });
    expect(prioriteEffective(t, maintenant)).toBe('critique');
  });

  it('un ticket critique en retard reste critique', () => {
    const t = ticket({ priorite: 'critique', cree_le: '2026-12-13T12:00:00Z' });
    expect(prioriteEffective(t, maintenant)).toBe('critique');
  });
});
