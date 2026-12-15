# Slides 52 et 53 · claude -p : les options

Module 3 · Headless. Les options utilisées dans les deux cas concrets des slides 52 et 53, poussées un cran plus loin : la
réponse est un JSON de forme imposée, et le script décide seul s'il y a un
problème.

| Fichier | Contenu |
|---|---|
| `revue-structuree.sh` | La revue, chaque option commentée, avec `--json-schema` |
| `REVIEW.md` | Les consignes de revue, passées par `--append-system-prompt-file` |

La version du TP 3 (`tp3-headless/relire.sh`) rend du texte et relève le coût
de chaque essai dans un CSV.

## Texte ou JSON imposé ?

| | `--output-format json` seul | Avec `--json-schema` |
|---|---|---|
| La réponse | Du texte, dans `result` | Un objet, dans `structured_output` |
| Pour un humain | Oui | Il faut le mettre en forme |
| Pour un script | Il faut relire le texte | Il compte, filtre, décide |

Si Claude n'arrive pas à rendre la forme demandée (une revue qui s'arrête au
budget, par exemple), `structured_output` est absent : le script le vérifie
avant de s'en servir.

## Les champs du JSON

`result` (le texte), `subtype` (`success`, ou la raison de l'arrêt),
`is_error`, `num_turns`, `duration_ms`, `total_cost_usd` (une estimation),
`session_id` (pour reprendre avec `--resume`), et `structured_output` avec
`--json-schema`.

## À essayer

Dans `helpdesk-jours2-3/`, modifiez un service, puis
`bash ../jour3/module3-headless/52-53-claude-p-les-options/revue-structuree.sh`.
Le code de sortie (`echo $?`) dit s'il y a un constat important.

Source : [Run Claude Code programmatically](https://code.claude.com/docs/en/headless).
