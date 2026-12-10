# Jour 3 · TP 3 · Le relecteur, hors du terminal (20 min)

## Point de départ : au choix

### Sur HelpDesk

`relecteur.ts` et `relecteur.py` : le même script dans les deux langages. Il relit le diff d'un projet avec les consignes de `REVIEW.md`, par l'Agent SDK. Il faut une clé API :

```bash
export ANTHROPIC_API_KEY=…          # PowerShell : $env:ANTHROPIC_API_KEY="…"
cd jour3/tp3-sdk
npm install                          # TypeScript
pip install claude-agent-sdk         # Python
```

Attention : tant que `ANTHROPIC_API_KEY` est définie dans un terminal, Claude Code lancé depuis ce terminal facture cette clé, pas votre abonnement.

### Sur votre projet

- **Sans pilotage** : un portage lancé par une commande, ou la pré-analyse des issues la nuit. Le guide : [`alpha3i/jour3/module3-tp3-sdk/sans-pilotage.md`](../../alpha3i/jour3/module3-tp3-sdk/sans-pilotage.md).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Lancer.** Avec un changement à relire dans `helpdesk-jours2-3/` (par exemple `git apply jour2/tp1-prompts/changement.patch`) :

   ```bash
   npx tsx relecteur.ts            # ou : python relecteur.py
   ```

2. **Régler.** En tête du script : retirez un outil, changez de modèle, bornez les tours à 2. Relancez à chaque fois.
3. **Relever.** Chaque exécution ajoute une ligne à `releve.csv` : le modèle, l'issue, les tours, la durée, le coût.

## C'est réussi quand

Vous avez trois lignes dans `releve.csv`, et vous savez dire ce que chaque réglage a changé dans la revue et dans le coût.

## Ce que le script montre

| Dans le terminal | Dans le script |
|---|---|
| Les règles `allow` | `allowedTools` : pré-autorisés |
| `--permission-mode dontAsk` | `permissionMode: 'dontAsk'` : le reste est refusé |
| CLAUDE.md, les réglages du projet | Rien n'est chargé par défaut : ce que vous passez, et rien d'autre |
| `--max-turns`, `--max-budget-usd` | `maxTurns`, `maxBudgetUsd` : par exécution |
| `/usage` | Le message `result` : coût, durée, tours |

Si une borne est atteinte, le message final n'est pas `success` : le script sort en erreur au lieu de publier une revue tronquée.

## Sur votre projet

- Passez votre dossier et votre branche : `npx tsx relecteur.ts ../../../mon-projet origin/main`.
- Remplacez `REVIEW.md` par vos consignes de revue.
- Vous avez déjà un outil construit sur l'Agent SDK ? Lisez-le avec la même grille : quels outils par étape, quel mode de permission, quelles bornes, quel coût relevé. Un `bypassPermissions` se justifie par ce qui l'entoure : des outils comptés et des hooks qui gardent les écritures.
