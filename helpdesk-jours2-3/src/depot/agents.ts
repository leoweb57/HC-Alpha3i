import type { Agent } from '../types.js';
import { tous, un } from './base.js';

export function listerAgents(): Agent[] {
  return tous<Agent>('SELECT id, nom, email, actif FROM agents ORDER BY nom');
}

export function trouverAgent(id: number): Agent | undefined {
  return un<Agent>('SELECT id, nom, email, actif FROM agents WHERE id = ?', [id]);
}
