import express, { type NextFunction, type Request, type Response } from 'express';
import { fileURLToPath } from 'node:url';
import { journal } from './journal.js';
import { routesDivers } from './routes/divers.js';
import { routesTickets } from './routes/tickets.js';
import { ErreurMetier } from './types.js';

export function creerApp() {
  const app = express();
  app.use(express.json());
  app.use(express.static(fileURLToPath(new URL('../public', import.meta.url))));

  // Si HELPDESK_TOKEN est défini, l'API exige ce jeton. L'interface le demande une fois.
  app.use((req, _res, next) => {
    const jeton = process.env.HELPDESK_TOKEN;
    if (jeton && req.headers.authorization !== `Bearer ${jeton}`) {
      throw new ErreurMetier(401, 'Jeton absent ou invalide.');
    }
    next();
  });

  app.use('/tickets', routesTickets);
  app.use('/', routesDivers);

  app.use((_req, _res, next) => next(new ErreurMetier(404, 'Route inconnue.')));

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((erreur: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (erreur instanceof ErreurMetier) {
      res.status(erreur.code).json({ erreur: erreur.message });
      return;
    }
    journal('erreur_inattendue', {
      message: erreur instanceof Error ? erreur.message : String(erreur),
    });
    res.status(500).json({ erreur: 'Erreur interne.' });
  });

  return app;
}
