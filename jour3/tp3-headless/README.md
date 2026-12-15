# Jour 3 · TP 3 · Le pipeline, lancé par claude -p

## Ce que vous allez faire

Relancer le pipeline du TP 2 sans ouvrir Claude Code : une commande `claude -p`. Puis lui passer la consigne dans un fichier Markdown, et lui demander une réponse dans une forme imposée.

**À la fin**, une commande livre le ticket 482 et rend un JSON court, qu'un script peut lire :

```json
{ "statut": "livre", "couverture_ok": true, "constats_importants": 0, "a_confirmer": ["…"] }
```

Ici, on vous donne les commandes : le but est de comprendre ce que fait chaque option. Tout se passe dans `helpdesk-jours2-3/`, sur la branche du TP 2. Les fichiers d'exemple sont dans `jour3/tp3-headless/exemple/`.

## Étape 0 · Faire le ménage

**Le besoin.** Pouvoir relancer `/livrer 482` autant de fois que vous voulez.

**Pourquoi.** Après le TP 2, le ticket est déjà livré : le code est là, et `docs/pipeline/482/` aussi. L'agent `regles` le voit et s'arrête avant l'étape 1.

**À vous.** Une fois, gardez vos agents et `/livrer` dans un commit :

```bash
git add .claude && git commit -m "Le pipeline du TP 2"
```

Puis, avant chaque essai, remettez `src/`, `tests/` et `docs/` à zéro :

```bash
bash ../jour3/tp3-headless/exemple/remettre-a-zero.sh
```

Le script fait `git restore src tests docs` (annule les modifications), puis `git clean -fd src tests docs` (supprime ce qui a été créé, dont `docs/pipeline/482/`).

**Les pièges.**

- **`git clean` sans dossier.** Il supprime tout ce qui n'est pas commité, vos agents compris : d'où le commit d'abord.

## Étape 1 · La commande la plus simple

**Le besoin.** Le même pipeline, sans terminal ouvert.

**Pourquoi.** C'est la commande qu'on met ensuite dans un hook Git, un job de CI ou une tâche de nuit.

**À vous.**

```bash
claude -p "/livrer 482" \
  --permission-mode acceptEdits \
  --allowedTools "Bash(npm *) Bash(node *) Bash(git status*) Bash(git diff*)" \
  --output-format json > livraison.json
```

| Option | Pourquoi |
|---|---|
| `-p "/livrer 482"` | Une consigne, un résultat, puis il s'arrête. Un skill se lance comme dans le terminal |
| `--permission-mode acceptEdits` | Les éditions de fichiers sont acceptées : personne n'est là pour répondre |
| `--allowedTools "…"` | Les seules commandes autorisées d'avance. Le reste est refusé |
| `--output-format json` | La réponse, avec le coût, la durée, le nombre d'appels |

Ouvrez `livraison.json` : `result`, `total_cost_usd`, `num_turns`.

**Les pièges.**

- **Ça paraît bloqué.** Rien ne s'affiche avant la fin. Comptez quelques minutes.
- **Une autorisation manquante.** En `-p`, rien ne vous demande : l'outil est refusé. Si le pipeline s'arrête, lisez `result`.

## Étape 2 · La consigne dans un fichier

**Le besoin.** Ne plus écrire la consigne dans la commande.

**Pourquoi.** Un fichier se relit, se versionne, et se change sans toucher au script qui lance `claude -p`.

**À vous.** Faites le ménage (étape 0), puis :

```bash
claude -p \
  --permission-mode acceptEdits \
  --allowedTools "Bash(npm *) Bash(node *) Bash(git status*) Bash(git diff*)" \
  --output-format json < ../jour3/tp3-headless/exemple/livrer-482.md > livraison.json
```

`<` envoie le fichier sur l'entrée standard : il remplace le texte en argument. Ouvrez `exemple/livrer-482.md` : il contient simplement `/livrer 482`.

**Les pièges.**

- **Le texte en argument ET un fichier.** Choisissez l'un ou l'autre.

## Étape 3 · Une réponse dans une forme imposée

**Le besoin.** Une réponse courte, toujours de la même forme, qu'un script peut lire.

**Pourquoi.** `result` est du texte libre : un script ne peut pas décider dessus. Avec un schéma JSON, Claude rend exactement les champs demandés.

**À vous.** Ménage, puis :

```bash
claude -p \
  --permission-mode acceptEdits \
  --allowedTools "Bash(npm *) Bash(node *) Bash(git status*) Bash(git diff*)" \
  --output-format json \
  --json-schema "$(cat ../jour3/tp3-headless/exemple/statut.json)" \
  < ../jour3/tp3-headless/exemple/livrer-482.md > livraison.json

node -e "console.log(require('./livraison.json').structured_output)"
```

Ouvrez `exemple/statut.json` : quatre champs, et une `description` pour chacun. `--json-schema` prend le schéma en texte, d'où `"$(cat …)"`. La réponse arrive dans `structured_output`.

**Les pièges.**

- **Mettre la durée dans le schéma.** Claude ne la connaît pas. La durée et le coût sont déjà dans la sortie : `duration_ms`, `total_cost_usd`.

## Étape 4 · Jouer avec le schéma

**Le besoin.** Obtenir une autre information, sans toucher au pipeline.

**Pourquoi.** Claude lit les `description` du schéma comme des consignes. Changer une description change ce qu'il met dans le champ.

**À vous.** Copiez `statut.json`, changez-le, relancez l'étape 3. Quelques idées :

- un champ `resume` : « en une phrase, pour un chef de projet, sans jargon » ;
- un champ `risque`, avec `enum: ["faible", "moyen", "eleve"]` : « le risque de régression si on livre tel quel » ;
- un champ `fichiers` : « les fichiers modifiés, un par ligne » ;
- la même description, écrite pour un développeur, puis pour un client.

**Les pièges.**

- **Un schéma trop gros.** Demandez ce que le script utilisera, pas tout.
- **Un champ dans `required` que Claude ne peut pas remplir.** Il inventera. Gardez `required` pour ce qu'il sait vraiment.

## Grille à cocher

- [ ] Les agents et `/livrer` sont dans un commit.
- [ ] Le ménage remet `src/`, `tests/` et `docs/` à zéro, sans toucher `.claude/`.
- [ ] `claude -p "/livrer 482"` livre le ticket sans rien demander.
- [ ] Vous savez lire le coût dans `livraison.json`.
- [ ] La consigne vient d'un fichier Markdown.
- [ ] La réponse respecte le schéma, dans `structured_output`.
- [ ] Un champ ajouté au schéma, avec sa description, revient rempli.

## Ce que vous devez obtenir

Testé le 15 décembre, avec la solution du TP 2, en une passe, pour environ 1 $ :

```json
{
  "statut": "livre",
  "couverture_ok": true,
  "constats_importants": 0,
  "a_confirmer": [
    "Délai de réouverture : 168 heures glissantes…",
    "Le retard se calcule depuis cree_le, qui ne change pas…"
  ]
}
```

Les points à confirmer changent d'une exécution à l'autre : c'est normal.
