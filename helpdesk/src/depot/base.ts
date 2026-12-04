import { readFileSync } from 'node:fs';
import initSqlJs, { type Database, type SqlValue } from 'sql.js';

let base: Database | undefined;

function lire(nom: string): string {
  return readFileSync(new URL(nom, import.meta.url), 'utf8');
}

/** Ouvre une base SQLite en mémoire et y charge le schéma et les données fictives. */
export async function ouvrirBase(): Promise<void> {
  const SQL = await initSqlJs();
  base = new SQL.Database();
  base.exec(lire('schema.sql'));
  base.exec(lire('donnees.sql'));
}

function connexion(): Database {
  if (!base) throw new Error('Base non ouverte : appelez ouvrirBase() au démarrage.');
  return base;
}

export function tous<T>(sql: string, params: SqlValue[] = []): T[] {
  const requete = connexion().prepare(sql);
  requete.bind(params);
  const lignes: unknown[] = [];
  while (requete.step()) lignes.push(requete.getAsObject());
  requete.free();
  return lignes as T[];
}

export function un<T>(sql: string, params: SqlValue[] = []): T | undefined {
  return tous<T>(sql, params)[0];
}

/** Exécute une écriture et renvoie l'identifiant de la dernière ligne insérée. */
export function executer(sql: string, params: SqlValue[] = []): number {
  connexion().run(sql, params);
  return un<{ id: number }>('SELECT last_insert_rowid() AS id')?.id ?? 0;
}
