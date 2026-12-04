// Interface minimale de HelpDesk. Pas de framework : fetch et le DOM.
const etat = { page: 1, parPage: 10, statut: '', agents: [] };

async function api(chemin, options = {}) {
  const entetes = { 'Content-Type': 'application/json' };
  const jeton = sessionStorage.getItem('jeton');
  if (jeton) entetes.Authorization = `Bearer ${jeton}`;
  const reponse = await fetch(chemin, { ...options, headers: entetes });
  if (reponse.status === 401) {
    const saisi = window.prompt('Jeton HelpDesk');
    if (!saisi) throw new Error('Jeton requis.');
    sessionStorage.setItem('jeton', saisi);
    return api(chemin, options);
  }
  const corps = await reponse.json();
  if (!reponse.ok) throw new Error(corps.erreur ?? 'Erreur');
  return corps;
}

function cellule(texte) {
  const td = document.createElement('td');
  td.textContent = texte;
  return td;
}

function ligne(ticket) {
  const tr = document.createElement('tr');
  tr.dataset.ticket = ticket.id;
  tr.append(cellule(ticket.id), cellule(ticket.titre), cellule(ticket.client));

  const priorite = document.createElement('td');
  const badge = document.createElement('span');
  badge.className = `badge ${ticket.priorite_effective}`;
  badge.textContent = ticket.priorite_effective;
  priorite.append(badge);
  if (ticket.en_retard) {
    const retard = document.createElement('span');
    retard.className = 'retard';
    retard.textContent = 'en retard';
    priorite.append(retard);
  }
  tr.append(priorite, cellule(ticket.statut.replace('_', ' ')));

  const agent = etat.agents.find((a) => a.id === ticket.agent_id);
  tr.append(cellule(agent ? agent.nom : '—'));

  const actions = document.createElement('td');
  if (ticket.statut !== 'clos') {
    const choix = document.createElement('select');
    choix.setAttribute('aria-label', `Assigner le ticket ${ticket.id}`);
    choix.append(new Option('Assigner à…', ''));
    etat.agents.filter((a) => a.actif).forEach((a) => choix.append(new Option(a.nom, a.id)));
    choix.addEventListener('change', async () => {
      if (!choix.value) return;
      await api(`/tickets/${ticket.id}/assigner`, {
        method: 'POST',
        body: JSON.stringify({ agent_id: Number(choix.value) }),
      });
      charger();
    });
    const clore = document.createElement('button');
    clore.type = 'button';
    clore.className = 'secondaire';
    clore.textContent = 'Clôturer';
    clore.addEventListener('click', async () => {
      await api(`/tickets/${ticket.id}/cloturer`, { method: 'POST' });
      charger();
    });
    actions.append(choix, ' ', clore);
  }
  tr.append(actions);
  return tr;
}

async function charger() {
  const requete = new URLSearchParams({ page: etat.page, parPage: etat.parPage });
  if (etat.statut) requete.set('statut', etat.statut);
  const resultat = await api(`/tickets?${requete}`);
  document.getElementById('lignes').replaceChildren(...resultat.tickets.map(ligne));
  const pages = Math.max(1, Math.ceil(resultat.total / etat.parPage));
  document.getElementById('pagination').textContent =
    `Page ${etat.page} sur ${pages} · ${resultat.total} tickets`;
  document.getElementById('precedente').disabled = etat.page <= 1;
  document.getElementById('suivante').disabled = etat.page >= pages;
}

document.getElementById('formulaire').addEventListener('submit', async (evenement) => {
  evenement.preventDefault();
  const formulaire = evenement.target;
  const message = document.getElementById('message');
  try {
    const cree = await api('/tickets', {
      method: 'POST',
      body: JSON.stringify(Object.fromEntries(new FormData(formulaire))),
    });
    message.textContent = `Ticket ${cree.id} créé.`;
    formulaire.reset();
    charger();
  } catch (erreur) {
    message.textContent = erreur.message;
  }
});

document.getElementById('filtre-statut').addEventListener('change', (evenement) => {
  etat.statut = evenement.target.value;
  etat.page = 1;
  charger();
});
document.getElementById('precedente').addEventListener('click', () => {
  etat.page -= 1;
  charger();
});
document.getElementById('suivante').addEventListener('click', () => {
  etat.page += 1;
  charger();
});

api('/agents').then((agents) => {
  etat.agents = agents;
  charger();
});
