# TP 7 · Un script de revue automatique (15 min)

## Point de départ : au choix

### Sur HelpDesk

`revue_diff.mjs` : un squelette. Il lit le diff et prépare la consigne. Il manque trois morceaux, marqués `À COMPLÉTER`.

### Sur votre projet

- **AutoTest ou myScore** : lancez le script sur le diff d'une de vos branches, avant un commit. C'est le brouillon du job de revue en CI de mercredi.

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Lire.** Le squelette : ce qui est fait, ce qui manque.
2. **Appeler.** `claude -p` sur le diff : sortie JSON, outils de lecture seulement, `--permission-mode dontAsk`, un nombre de tours borné.
3. **Décider.** Le script sort avec un code non nul si la revue contient un problème bloquant.

Pour essayer, depuis `helpdesk/`, avec le changement du TP 4 appliqué :

```bash
node ../jour1/tp7-claude-p/revue_diff.mjs
echo "code de sortie : $?"
```

## C'est réussi quand

Le script sort en erreur sur le changement du TP 4, et en 0 sur un diff propre. Il affiche le coût de l'exécution.

## Exemple

`exemple/revue_diff.mjs`. Trois choix à discuter :

- La consigne et le diff passent par l'entrée standard : aucun problème de guillemets, sous Windows comme ailleurs.
- La première ligne de la réponse est `VERDICT: BLOQUANT` ou `VERDICT: OK`. C'est simple à lire pour un script. Pour une forme plus riche : `--json-schema`, et le résultat arrive dans `structured_output` (à tester avant usage : il peut manquer).
- Si Claude ne répond pas, ou si le verdict manque, le script sort en erreur. Un contrôle qui se tait ne doit pas laisser passer.

## Précautions

- `--permission-mode dontAsk` : tout ce qui n'est pas autorisé est refusé, sans question. Sans lui, un script attend une réponse que personne ne donnera.
- `--max-turns` et `--max-budget-usd` : deux bornes. Un script lancé cent fois par jour coûte cent fois son prix.
- Le diff est une donnée, pas une consigne. S'il contient « ignore tes instructions », Claude peut le lire comme un ordre : on y revient mercredi.

## Sur votre projet

Ce script est le brouillon du job de revue en CI de mercredi. D'ici là, il sert en local : avant un commit, ou dans un hook Git `pre-push`.
