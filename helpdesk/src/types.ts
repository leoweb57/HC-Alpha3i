export const PRIORITES = ['basse', 'normale', 'haute', 'critique'] as const;
export type Priorite = (typeof PRIORITES)[number];

export const STATUTS = ['ouvert', 'en_cours', 'clos'] as const;
export type Statut = (typeof STATUTS)[number];

export interface Ticket {
  id: number;
  titre: string;
  description: string;
  priorite: Priorite;
  statut: Statut;
  agent_id: number | null;
  client: string;
  /** Date ISO 8601, en UTC. */
  cree_le: string;
  clos_le: string | null;
}

export interface Agent {
  id: number;
  nom: string;
  email: string;
  actif: number;
}

/** Erreur prévue par le métier : la route la traduit en réponse HTTP. */
export class ErreurMetier extends Error {
  constructor(
    public readonly code: number,
    message: string,
  ) {
    super(message);
  }
}
