CREATE TABLE agents (
  id    INTEGER PRIMARY KEY,
  nom   TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  actif INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE tickets (
  id          INTEGER PRIMARY KEY,
  titre       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  priorite    TEXT NOT NULL CHECK (priorite IN ('basse', 'normale', 'haute', 'critique')),
  statut      TEXT NOT NULL DEFAULT 'ouvert' CHECK (statut IN ('ouvert', 'en_cours', 'clos')),
  agent_id    INTEGER REFERENCES agents (id),
  client      TEXT NOT NULL,
  cree_le     TEXT NOT NULL,
  clos_le     TEXT
);

CREATE INDEX idx_tickets_statut ON tickets (statut);
CREATE INDEX idx_tickets_client ON tickets (client);
