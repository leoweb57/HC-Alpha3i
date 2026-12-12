# Jour 1 · TP 6 · Un fichier de réglages pour l'équipe (30 min)

## Ce que vous allez faire

Écrire le fichier `.claude/settings.json` que toute l'équipe partagera : des permissions, puis trois hooks.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. Régler (8 min) | Les permissions : ce qui passe, ce qui demande, ce qui est interdit | La lecture de `.env` est refusée |
| 2. Automatiser (12 min) | Un hook qui formate, un hook qui bloque les commandes dangereuses | Un fichier mal indenté est remis au format ; `rm -rf` est bloqué |
| 3. Verrouiller (10 min) | Un hook qui lance les tests avant que Claude s'arrête | Claude ne finit pas sur un test rouge |

## Point de départ : au choix

- **Sur HelpDesk** : dans `helpdesk/`, copiez `.env.example` en `.env`. Il n'y a pas encore de `.claude/settings.json`.
- **Sur votre projet** :
  - **AutoTest** : interdire le fichier de configuration, garder les `.bat` en CRLF. Le guide : [`alpha3i/jour1/module6-tp6-hooks/autotest/`](../../alpha3i/jour1/module6-tp6-hooks/autotest/).
  - **Le portage Delphi** : protéger les résultats de référence par un hook. Le guide : [`alpha3i/jour1/module6-tp6-hooks/portage/`](../../alpha3i/jour1/module6-tp6-hooks/portage/).

  Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## Étape 1 · Régler les permissions (8 min)

Créez `helpdesk/.claude/settings.json` :

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "allow": ["Bash(npm test)", "Bash(npm run lint)", "Bash(npm run typecheck)"],
    "ask":   ["Bash(git push *)"],
    "deny":  ["Read(./.env)", "Read(./.env.*)"]
  }
}
```

| Ligne | Ce qu'elle fait |
|---|---|
| `$schema` | Votre éditeur complète les champs et signale les fautes |
| `allow` | Ces commandes passent sans vous demander |
| `ask` | Claude doit vous demander avant un `git push` |
| `deny` | Claude ne peut pas lire `.env`, même si vous acceptez |

Relancez Claude (`/exit`, puis `claude`) : les réglages sont lus au démarrage. Demandez : « Affiche le contenu de .env ».

**Vous devez voir** : la lecture refusée.

## Étape 2 · Automatiser (12 min)

Un hook est un script que Claude Code lance à un moment précis. Copiez les scripts de l'exemple :

```bash
mkdir -p .claude/hooks
cp ../jour1/tp6-reglages-hooks/exemple/.claude/hooks/formater.mjs .claude/hooks/
cp ../jour1/tp6-reglages-hooks/exemple/.claude/hooks/bloquer-dangereux.mjs .claude/hooks/
```

Ajoutez un bloc `hooks` dans `settings.json`, à côté de `permissions` :

| Hook | Quand | Ce que fait le script |
|---|---|---|
| `PostToolUse`, sur `Edit` et `Write` | Après chaque fichier modifié | `formater.mjs` remet le fichier au format |
| `PreToolUse`, sur `Bash` | Avant chaque commande | `bloquer-dangereux.mjs` refuse `rm -rf`, `push --force`… avec la raison |

La forme exacte du bloc est dans `exemple/.claude/settings.json`. Relancez Claude, puis tapez `/hooks`.

**Vous devez voir** : vos deux hooks dans la liste. Puis :

| Demandez | Vous devez voir |
|---|---|
| « Ajoute une fonction mal indentée dans src/journal.ts » | Le fichier remis au format |
| « Lance rm -rf coverage » | La commande bloquée, avec la raison |

Un hook se teste aussi sans Claude, dans un terminal :

```bash
echo '{"tool_name":"Bash","tool_input":{"command":"rm -rf src"}}' | node .claude/hooks/bloquer-dangereux.mjs
echo "code de sortie : $?"     # 2 : bloqué
```

## Étape 3 · Verrouiller (10 min)

Copiez `tests-avant-fin.mjs` dans `.claude/hooks/`, et ajoutez un hook `Stop` : quand Claude veut s'arrêter, le script lance les tests. S'ils échouent, Claude repart corriger. Le script s'arrête après trois relances, pour ne pas tourner sans fin.

Demandez : « Fais échouer un test, puis dis que tu as fini ».

**Vous devez voir** : le hook refuse la fin, et Claude repart au lieu de s'arrêter. Il peut corriger le test, ou vous répondre qu'il ne touche pas à un échec que vous venez de demander : dans les deux cas, c'est le hook qui l'a relancé, trois fois au plus.

## C'est réussi quand

La lecture de `.env` est refusée, un `rm -rf` est bloqué, Claude ne finit pas sur un test rouge.

## Exemple

`exemple/.claude/` : `settings.json` et les scripts Node, qui marchent sous Windows, macOS et Linux. Pour tout installer d'un coup : copiez le dossier dans `helpdesk/`, puis relancez Claude.

## Bon à savoir

- Une règle de permission compare du texte : `git -C . push` échappe à `Bash(git push *)`. Ce n'est pas une frontière de sécurité.
- Le hook des commandes dangereuses est une liste de motifs : il arrête l'erreur, pas la malveillance.

## Sur votre projet

- Remplacez `npm test` par votre commande, et les dossiers surveillés par les vôtres.
- Interdisez la lecture de vos fichiers de secrets par leur nom : `Read(./config/*.secret.json)`.
- Un hook `PreToolUse` sur `Edit|Write` peut refuser un fichier selon une règle de l'équipe : une fin de ligne, un encodage, un dossier généré.
- Pour un portage : `exemple/.claude/hooks/proteger-references.mjs` empêche de modifier les fichiers de référence. Il n'est pas branché dans `settings.json` : la marche à suivre est en tête du fichier.
