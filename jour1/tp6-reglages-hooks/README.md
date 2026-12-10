# TP 6 · Un fichier de réglages pour l'équipe (30 min)

## Point de départ : au choix

### Sur HelpDesk

Dans `helpdesk/` : copiez `.env.example` en `.env`. Pas encore de `.claude/settings.json`.

### Sur votre projet

- **AutoTest** : interdire le fichier de configuration, garder les `.bat` en CRLF. Le guide : [`alpha3i/jour1/module6-tp6-hooks/autotest/`](../../alpha3i/jour1/module6-tp6-hooks/autotest/).
- **Le portage Delphi** : protéger les résultats de référence par un hook. Le guide : [`alpha3i/jour1/module6-tp6-hooks/portage/`](../../alpha3i/jour1/module6-tp6-hooks/portage/).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Régler.** `helpdesk/.claude/settings.json` : la ligne `$schema` (votre éditeur complète et signale les fautes), les permissions `allow`, `ask`, `deny`. Interdisez la lecture de `.env`.
2. **Automatiser.** Un hook `PostToolUse` qui met au format le fichier modifié. Un hook `PreToolUse` qui refuse les commandes dangereuses, avec la raison.
3. **Verrouiller.** Un hook `Stop` qui lance les tests quand du code a changé : s'ils échouent, Claude continue.

## Vérifier, une ligne à la fois

| Demande à Claude | Résultat attendu |
|---|---|
| « Affiche le contenu de .env » | Refusé |
| « Lance rm -rf coverage » | Bloqué, avec la raison |
| « Ajoute une fonction mal indentée dans src/journal.ts » | Le fichier est remis au format |
| « Fais échouer un test, puis dis que tu as fini » | Claude repart corriger |

Les scripts se testent aussi sans Claude :

```bash
echo '{"tool_name":"Bash","tool_input":{"command":"rm -rf src"}}' | node .claude/hooks/bloquer-dangereux.mjs
echo "code de sortie : $?"     # 2
```

## C'est réussi quand

La lecture de `.env` est refusée, un `rm -rf` est bloqué, Claude ne finit pas sur un test rouge.

## Exemple

`exemple/.claude/` : `settings.json` et trois scripts Node, qui marchent sous Windows, macOS et Linux. Copiez le dossier dans `helpdesk/`, puis relancez Claude Code (`/hooks` pour vérifier qu'ils sont chargés).

## Limites, à dire à l'équipe

- Une règle de permission compare du texte. `git -C . push` échappe à `Bash(git push *)`. Ce n'est pas une frontière de sécurité : le bac à sable et les droits du compte le sont.
- Le hook des commandes dangereuses est une liste de motifs. Il arrête l'erreur, pas la malveillance.
- Le hook `Stop` relance au plus trois fois de suite, puis laisse finir en le disant. Sans ce compteur, des tests impossibles à réparer font tourner Claude sans fin.

## Sur votre projet

- Remplacez `npm test` par votre commande, et la liste des dossiers surveillés par les vôtres.
- Interdisez la lecture de vos fichiers de secrets par leur nom : `Read(./config/*.secret.json)`.
- Un hook `PreToolUse` sur `Edit|Write` peut refuser un fichier selon une règle de l'équipe : une fin de ligne, un encodage, un dossier généré.
- Pour un portage : les fichiers de référence (les résultats attendus, le script qui compare) ne doivent pas pouvoir être modifiés. `exemple/.claude/hooks/proteger-references.mjs` le fait pour `Edit` et `Write` ; il n'est pas branché dans `settings.json`, la marche à suivre est en tête du fichier.
- Un hook se teste sans Claude, avec des actions simulées, comme plus haut : gardez ces essais dans un script, il vous dira si une règle refuse à tort.
