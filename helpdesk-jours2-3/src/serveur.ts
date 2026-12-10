import { creerApp } from './app.js';
import { ouvrirBase } from './depot/base.js';
import { journal } from './journal.js';

const port = Number(process.env.PORT ?? 3000);

await ouvrirBase();
creerApp().listen(port, () => {
  journal('demarrage', { url: `http://localhost:${port}` });
});
