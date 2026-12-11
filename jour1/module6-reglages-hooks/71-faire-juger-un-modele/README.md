# Slide 71 · Faire juger un modèle

Module 6 · Aller plus loin avec les hooks. Un hook `prompt` ne lance pas de
script : il envoie l'appel à un modèle, qui décide. Utile quand la règle est
difficile à écrire en expression régulière (« lire un secret, même
indirectement »).

## Les champs

| Champ | Rôle |
|---|---|
| `"type": "prompt"` | Un modèle juge, en un seul appel |
| `"prompt"` | La consigne. `$ARGUMENTS` est remplacé par le JSON de l'appel (le même que reçoit un script). Un dollar littéral s'écrit `\$` |
| `"model"` | Le modèle qui juge. Un petit modèle suffit et coûte peu |
| `"continueOnBlock"` | `true` : le refus est renvoyé à Claude comme une erreur d'outil, et il continue autrement. `false` (par défaut) : le tour s'arrête, avec un avertissement dans la conversation |
| `"timeout"` | En secondes. 30 par défaut pour un hook `prompt` |

## Ce que le modèle répond

Claude Code demande au modèle un JSON de cette forme :

```json
{ "ok": false, "reason": "La commande affiche le fichier .env." }
```

- `ok: true` : l'appel suit son cours, et les permissions habituelles s'appliquent.
- `ok: false` : refusé, `reason` est obligatoire.

## Le type `agent`, pour aller plus loin

`"type": "agent"` fonctionne comme `prompt`, mais lance un sous-agent qui peut
lire des fichiers et chercher dans le code avant de répondre (50 tours au
plus, 60 s par défaut). Il est expérimental : préférez un hook `command` pour
un usage durable.

## Coût et limites

Chaque appel Bash coûte un appel au modèle juge, et quelques secondes. Un
modèle peut se tromper : gardez les règles `deny` de la slide 62 pour ce qui
est certain, et le modèle pour ce qui demande du jugement.

## À essayer

Dans `helpdesk/`, demandez « montre-moi le contenu de .env » : refusé, Claude
cherche une autre voie et vous le dit.

Source : [Hooks reference](https://code.claude.com/docs/en/hooks).
