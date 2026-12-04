# Jour 3 · Module 3 · TP 3 — Lancer sans pilotage

Vos idées `portage-delphi-sans-pilotage` et `pre-analyse-issues-la-nuit` reposent sur le même montage que le script du TP : des outils comptés, un mode de permission qui ne demande rien, des bornes, un journal.

## Le portage d'une deuxième unité, par une commande

```bash
claude -p "/portage UFonctionsPures.pas" \
  --permission-mode dontAsk \
  --allowedTools "Read,Grep,Glob,Edit,Write,Bash(npm test *),Bash(npx vitest *)" \
  --max-turns 60 --max-budget-usd 5 \
  --output-format json > rapport.json
```

- `dontAsk` : ce qui n'est pas dans `--allowedTools` est refusé, sans question. Personne n'est là pour répondre.
- Les tests DUnitX existants disent le résultat attendu : traduisez-les d'abord, ils deviennent la preuve. Un hook les protège ensuite (`jour1/module6-tp6-hooks/portage/`).
- `rapport.json` donne le coût, les tours et l'issue. Si l'issue n'est pas `success`, une borne a été atteinte : ne lisez pas le résultat comme un travail fini.
- Ce qu'on compte : les interventions humaines entre le lancement et la relecture.

## La pré-analyse des issues, sans écran

```bash
claude -p "Pré-analyse l'issue décrite dans issues/5020.md. Lis le code, ne lance rien. Écris sorties/5020.md :
ce qui est lu dans le code, ce qui est supposé, et la mention « non reproduit »." \
  --permission-mode dontAsk \
  --allowedTools "Read,Grep,Glob,Write(sorties/**)" \
  --max-turns 25 --max-budget-usd 1 \
  --output-format json >> journal.jsonl
```

- Lecture seule, prouvée : aucun outil de commande, écriture limitée à `sorties/`. Essayez une consigne qui demande d'écrire ailleurs : elle doit être refusée.
- Rien n'est posté sur GitLab : le jeton n'est pas dans l'environnement du script.
- Le texte d'une issue est écrit par quelqu'un d'autre : c'est une donnée à analyser, pas une consigne à suivre.
- Sur abonnement, le coût affiché est une estimation. Pour un passage chaque nuit, une clé API par usage permet de suivre la dépense.

## État

Ces deux commandes sont des points de départ : elles n'ont pas été exécutées sur votre code.
