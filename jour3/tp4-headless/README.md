# Jour 3 · TP 4 · Le pipeline, lancé par claude -p

## Ce que vous allez faire

Relancer le pipeline du TP 3 sans ouvrir Claude Code : une commande `claude -p`. Puis lui passer la consigne dans un fichier Markdown, et lui demander une réponse dans une forme imposée.

**À la fin**, une commande livre le ticket 482 et rend un JSON court, qu'un script peut lire :

```json
{ "statut": "livre", "couverture_ok": true, "constats_importants": 0, "a_confirmer": ["…"] }
```

Ici, on vous donne les commandes : le but est de comprendre ce que fait chaque option. Tout se passe dans `helpdesk-jours2-3/`, sur la branche du TP 3. Les fichiers d'exemple sont dans `jour3/tp4-headless/exemple/`.

## Étape 0 · Faire le ménage

**Le besoin.** Pouvoir relancer `/livrer 482` autant de fois que vous voulez.

**Pourquoi.** Après le TP 3, le ticket est déjà livré : le code est là, et `docs/pipeline/482/` aussi. L'agent `regles` le voit et s'arrête avant l'étape 1.

**À vous.** Une fois, gardez vos agents et `/livrer` dans un commit :

```bash
git add .claude && git commit -m "Le pipeline du TP 3"
```

Puis, avant chaque essai, remettez `src/`, `tests/` et `docs/` à zéro :

```bash
bash ../jour3/tp4-headless/exemple/remettre-a-zero.sh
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
- **« no stdin data received in 3s ».** Sans fichier sur l'entrée standard, `claude -p` attend 3 secondes, puis continue. Ajoutez `< /dev/null` pour l'éviter.

## Étape 2 · La consigne dans un fichier

**Le besoin.** Ne plus écrire la consigne dans la commande.

**Pourquoi.** Un fichier se relit, se versionne, et se change sans toucher au script qui lance `claude -p`.

**À vous.** Faites le ménage (étape 0), puis :

```bash
claude -p \
  --permission-mode acceptEdits \
  --allowedTools "Bash(npm *) Bash(node *) Bash(git status*) Bash(git diff*)" \
  --output-format json < ../jour3/tp4-headless/exemple/livrer-482.md > livraison.json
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
  --json-schema "$(cat ../jour3/tp4-headless/exemple/statut.json)" \
  < ../jour3/tp4-headless/exemple/livrer-482.md > livraison.json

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

## Bonus : d'autres options à essayer

Une option à la fois, puis comparez `total_cost_usd`, `duration_ms` et le résultat.

| Option | Ce qu'elle fait |
|---|---|
| `--model sonnet`, `--effort low` | Le modèle et l'effort de la session (module 1) |
| `--max-turns 30`, `--max-budget-usd 2` | Des bornes : l'exécution s'arrête au-delà |
| `--append-system-prompt-file REVIEW.md` | Des consignes en plus, depuis un fichier |
| `--disallowedTools "Bash(git push *)"` | Interdire un outil, même s'il serait permis ailleurs |
| `--permission-mode dontAsk` | Tout ce qui n'est pas autorisé d'avance est refusé, sans question |
| `--mcp-config serveurs.json` | Les serveurs MCP de cette exécution seulement |
| `claude -p -c "…"` | Répondre à la dernière exécution lancée dans ce dossier : Claude repart de son historique. Utile quand il finit sur une question |
| `--resume <id>` | Reprendre une exécution précise, par son identifiant (`session_id` dans la sortie JSON) |
| `--output-format stream-json --verbose` | Suivre l'exécution en direct, message par message |
| `--no-session-persistence` | Ne pas garder la session sur le disque |
| `-w essai` | Lancer l'exécution dans un worktree |

**Ce qui ne marche qu'en interactif.** En `claude -p`, personne ne répond :

- une demande d'autorisation devient un refus ;
- Claude ne peut pas attendre votre réponse : s'il finit sur une question, la session est terminée. Répondez avec `claude -p -c "…"` ;
- la publication d'un artefact est désactivée par défaut (voir le bonus suivant).

## Bonus : publier un artefact depuis claude -p

Par défaut, `claude -p` n'a pas l'outil qui publie un artefact. La variable `CLAUDE_CODE_ARTIFACT=1` l'ajoute.

**À vous.** Dans un dossier vide :

```bash
CLAUDE_CODE_ARTIFACT=1 claude -p "Crée une petite page HTML de test, avec un formulaire de retour (nom, note de 1 à 5, commentaire), puis publie-la comme artefact et donne-moi son lien." \
  --allowedTools "Artifact Write Read" --permission-mode acceptEdits < /dev/null
```

Claude écrit la page, la publie, et rend un lien `claude.ai/artifact/…`. Ouvrez-le : vous retrouvez aussi l'artefact sur claude.ai, dans vos artefacts. Il est privé : vous le partagez ensuite depuis le menu Partager.

**Comment ça marche.**

- `CLAUDE_CODE_ARTIFACT=1` ajoute les outils `Artifact`, `ArtifactComments` et `ArtifactData`. Sans la variable, ils n'existent pas en `-p`.
- `Write` écrit la page sur le disque ; `Artifact` la publie.
- `--permission-mode acceptEdits` : personne n'est là pour accepter l'écriture du fichier.

**Quand ça marche.** Claude Code connecté à un compte claude.ai par `/login` : abonnement Pro, Max, Team ou Enterprise. L'artefact arrive sur ce compte.

**Quand ça ne marche pas.**

- Avec une clé API (`ANTHROPIC_API_KEY` définie), Bedrock ou Vertex : pas d'artefact. Vérifiez qu'aucune clé n'est définie dans votre terminal.
- Si votre organisation a désactivé les artefacts.

**Idée.** À la fin du pipeline, publier `docs/pipeline/482/revue.md` en page HTML, pour la personne qui recette.

- Testé le 15 décembre, sur un poste connecté à claude.ai : la page avec son formulaire est publiée, pour environ 0,13 $.
- Non testé : dans une CI, sans `/login`. La piste : un jeton créé par `claude setup-token`, passé en variable de CI.

## Grille à cocher

- [ ] Les agents et `/livrer` sont dans un commit.
- [ ] Le ménage remet `src/`, `tests/` et `docs/` à zéro, sans toucher `.claude/`.
- [ ] `claude -p "/livrer 482"` livre le ticket sans rien demander.
- [ ] Vous savez lire le coût dans `livraison.json`.
- [ ] La consigne vient d'un fichier Markdown.
- [ ] La réponse respecte le schéma, dans `structured_output`.
- [ ] Un champ ajouté au schéma, avec sa description, revient rempli.

## Ce que vous devez obtenir

Testé le 15 décembre, avec la solution du TP 3, en une passe, pour environ 1 $ :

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
