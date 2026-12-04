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
});
