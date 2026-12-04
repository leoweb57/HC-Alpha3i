/** Journal de l'application. Une ligne JSON par événement, sans donnée personnelle. */
export function journal(evenement: string, details: Record<string, unknown> = {}): void {
  if (process.env.NODE_ENV === 'test') return;
  process.stdout.write(
    JSON.stringify({ quand: new Date().toISOString(), evenement, ...details }) + '\n',
  );
}
