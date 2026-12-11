# Slide 34 · Un agent, de près : le testeur

Module 2 · Préparer le TP 2. L'agent `testeur` du pipeline, et le skill
`conventions-tests` qu'il précharge.

## Ce que dit chaque champ

| Champ | Valeur | Pourquoi |
|---|---|---|
| `description` | « Troisième étape de /livrer » | Claude sait quand le choisir |
| `tools` | `Read, Grep, Glob, Edit, Write, Bash` | Il écrit des tests et les lance |
| `model` | `sonnet` | Il exécute une spec, il ne la décide pas (module 1) |
| `maxTurns` | `30` | Une borne : il s'arrête au lieu de boucler |
| `skills` | `[conventions-tests]` | Les conventions de test sont chargées dès le départ, sans qu'il ait à les chercher |

Les consignes qui comptent le plus sont dans le texte : « Ne modifie jamais
`src/` », « Ne modifie aucun test existant ». `tools` ne peut pas les imposer
(Edit sert aux deux dossiers) : c'est la revue de l'étape 5, et le diff, qui
vérifient.

Pour les droits par dossier, un hook `PreToolUse` sur `Edit|Write` avec
`"if": "Edit(src/**)"` peut refuser toute modification de `src/` par cet agent :
les hooks se déclarent aussi dans l'en-tête d'un agent (`hooks:`). Voir le
module 6 de lundi.

Tous les champs d'en-tête d'un agent sont listés dans
`jour1/module5-sous-agents/50-relecteur/`.

Le pipeline complet est dans `tp2-pipeline/exemple/`.
