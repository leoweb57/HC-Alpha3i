import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { creerApp } from '../src/app.js';
import { ouvrirBase } from '../src/depot/base.js';

let serveur: Server;
let url: string;

beforeAll(async () => {
  await ouvrirBase();
  serveur = creerApp().listen(0);
  url = `http://localhost:${(serveur.address() as AddressInfo).port}`;
});

afterAll(() => {
  serveur.close();
});

describe('API', () => {
  it('GET /tickets/460 renvoie le ticket', async () => {
    const reponse = await fetch(`${url}/tickets/460`);
    expect(reponse.status).toBe(200);
    expect((await reponse.json()).client).toBe('Boulangerie Martin');
  });

  it('POST /tickets refuse une saisie invalide, au format { erreur }', async () => {
    const reponse = await fetch(`${url}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titre: '' }),
    });
    expect(reponse.status).toBe(400);
    expect(await reponse.json()).toHaveProperty('erreur');
  });

  it('une route inconnue renvoie 404', async () => {
    const reponse = await fetch(`${url}/inconnue`);
    expect(reponse.status).toBe(404);
  });

  it('GET /agents liste les agents', async () => {
    const agents = await (await fetch(`${url}/agents`)).json();
    expect(agents).toHaveLength(4);
  });

  it('DELETE /tickets/468 supprime un ticket clos', async () => {
    const reponse = await fetch(`${url}/tickets/468`, { method: 'DELETE' });
    expect(reponse.status).toBe(204);
    expect((await fetch(`${url}/tickets/468`)).status).toBe(404);
  });

  it('GET /tickets pagine et filtre', async () => {
    const page = await (await fetch(`${url}/tickets?statut=ouvert&page=1&parPage=5`)).json();
    expect(page.tickets).toHaveLength(5);
    expect(page.parPage).toBe(5);
  });

  it('GET /tickets/retard ne renvoie que des tickets non clos', async () => {
    const enRetard = await (await fetch(`${url}/tickets/retard`)).json();
    expect(enRetard.length).toBeGreaterThan(0);
    expect(enRetard.every((t: { statut: string }) => t.statut !== 'clos')).toBe(true);
  });

  it('POST /tickets crée, /assigner assigne, /cloturer clôture', async () => {
    const json = { 'Content-Type': 'application/json' };
    const cree = await (
      await fetch(`${url}/tickets`, {
        method: 'POST',
        headers: json,
        body: JSON.stringify({ titre: 'Écran figé', client: 'Garage Lemoine', priorite: 'haute' }),
      })
    ).json();
    const assigne = await (
      await fetch(`${url}/tickets/${cree.id}/assigner`, {
        method: 'POST',
        headers: json,
        body: JSON.stringify({ agent_id: 2 }),
      })
    ).json();
    expect(assigne.statut).toBe('en_cours');
    const clos = await (
      await fetch(`${url}/tickets/${cree.id}/cloturer`, { method: 'POST' })
    ).json();
    expect(clos.statut).toBe('clos');
  });

  it('GET /clients/:client/penalites renvoie un total', async () => {
    const reponse = await fetch(
      `${url}/clients/${encodeURIComponent('Fleurs Dubois')}/penalites?contrat=premium`,
    );
    expect(await reponse.json()).toHaveProperty('total');
  });
});
