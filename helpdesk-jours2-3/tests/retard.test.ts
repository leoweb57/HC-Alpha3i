import { describe, expect, it } from 'vitest';
import { estEnRetard } from '../src/services/retard.js';
import type { Ticket } from '../src/types.js';

function ticket(partiel: Partial<Ticket>): Ticket {
  return {
    id: 1,
    titre: 'Un ticket',
    description: '',
    priorite: 'normale',
    statut: 'ouvert',
    agent_id: null,
    client: 'Garage Lemoine',
    cree_le: '2026-12-14T08:00:00Z',
    clos_le: null,
    ...partiel,
  };
}

describe('tickets en retard', () => {
  it('un ticket critique ouvert depuis 2 heures est dans les temps', () => {
    const t = ticket({ priorite: 'critique', cree_le: '2026-12-14T08:00:00Z' });
    expect(estEnRetard(t, new Date('2026-12-14T10:00:00Z'))).toBe(false);
  });

  it('un ticket critique ouvert la veille au soir est en retard le lendemain matin', () => {
    const t = ticket({ priorite: 'critique', cree_le: '2026-12-13T22:00:00Z' });
    expect(estEnRetard(t, new Date('2026-12-14T05:00:00Z'))).toBe(true);
  });

  it('un ticket clos n’est jamais en retard', () => {
    const t = ticket({ priorite: 'critique', statut: 'clos', cree_le: '2026-12-01T08:00:00Z' });
    expect(estEnRetard(t, new Date('2026-12-14T10:00:00Z'))).toBe(false);
  });
});
