# Jour 1 · TP 2 · Cartographier un code inconnu (20 min)

## Ce que vous allez faire

Vous ne connaissez pas ce code. Vous allez le comprendre avec une méthode, en tirer un document, puis comparer avec un outil.

| Étape | Ce que vous faites | Ce que vous vérifiez |
|---|---|---|
| 1. La méthode (10 min) | Cinq questions, du général au précis, puis un document | `docs/ARCHITECTURE.md` existe, avec un schéma |
| 2. Un outil (7 min) | Le même code, analysé par un outil au choix | Ce que l'outil produit |
| 3. Comparer (3 min) | Vous mettez les deux résultats côte à côte | Ce que l'outil apporte, ou rate |

## Point de départ : au choix

- **Sur HelpDesk** : le dossier `helpdesk/`. Lancez `claude` depuis ce dossier.
- **Sur votre projet** :
  - **myScore, le modèle horaire (Delphi)** : faire expliquer les trois unités, puis extraire les règles métier, avec fichier et ligne. Le guide : [`alpha3i/jour1/module2-tp2-analyse/portage-modele-horaire.md`](../../alpha3i/jour1/module2-tp2-analyse/portage-modele-horaire.md).
  - **AutoTest** : cartographier le service d'agents : couches, points d'entrée, trajet d'un `POST /run`.

  Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## Option, avant l'étape 1 · Installer un plugin LSP

Le plugin LSP dépend du langage analysé. HelpDesk est en TypeScript. Dans un terminal :

```bash
npm install -g typescript-language-server typescript
claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install typescript-lsp@claude-plugins-official --scope user
```

Le plugin n'installe pas le serveur : sans la première ligne, Claude signale que le serveur est introuvable. Relancez ensuite `claude`.

Autres langages : `pyright-lsp` (Python), `jdtls-lsp` (Java), `csharp-lsp` (C#), `php-lsp` (PHP), `clangd-lsp` (C/C++).

## Étape 1 · La méthode (10 min)

Passez en mode plan : **Maj+Tab** jusqu'à voir « plan mode ». Claude lit, mais ne modifie rien.

Posez les cinq questions de `questions.md`, une par une, dans l'ordre :

| Question | Ce qu'elle donne |
|---|---|
| 1. La carte | Les couches, les dossiers, les points d'entrée |
| 2. Le trajet | Le chemin d'une requête `GET /tickets`, fichier par fichier |
| 3. Les règles | Où sont les règles métier, avec les lignes |
| 4. Les risques | Ce qui est fragile ou pas vraiment testé |
| 5. L'impact | Ce qui casse si on change `DELAIS_HEURES` |

Quittez le mode plan (**Maj+Tab**), puis demandez :

```text
Écris docs/ARCHITECTURE.md à partir du code : les couches avec un schéma Mermaid,
le modèle de données, les endpoints, les zones à risque. Une page au plus.
```

**Vous devez voir** : le fichier `docs/ARCHITECTURE.md` créé, avec un bloc ` ```mermaid `.

## Étape 2 · Un outil (7 min)

Choisissez **un** outil et installez-le dans un terminal. Pour les deux plugins officiels, ajoutez d'abord la marketplace (une seule fois) :

```bash
claude plugin marketplace add anthropics/claude-plugins-official
```

| Outil | Installation (terminal) | Ce que vous tapez dans Claude | Où est le résultat |
|---|---|---|---|
| `feature-dev` (plugin officiel) | `claude plugin install feature-dev@claude-plugins-official --scope user` | « Launch code-explorer to trace how GET /tickets works » | Dans la conversation |
| `code-modernization` (plugin officiel) | `claude plugin install code-modernization@claude-plugins-official --scope user` | `/code-modernization:modernize-preflight`, puis `/code-modernization:modernize-map` | Dans `analysis/` |
| Archify (skill communautaire, [archify.si](https://archify.si)) | `npx -y skills@latest add https://archify.si --skill archify --agent claude-code` | « Analyze this repository, then use archify to create a high-level runtime architecture diagram » | Un schéma |

Relancez `claude` après l'installation. `code-modernization` demande une préparation (`modernize-preflight`) avant la première analyse : prenez-le seulement si vous avez du temps.

## Étape 3 · Comparer (3 min)

Mettez le résultat de l'outil à côté de votre `docs/ARCHITECTURE.md`. Répondez à deux questions :

- Qu'a-t-il trouvé que votre document n'a pas ?
- Qu'a-t-il raté ?

## C'est réussi quand

- `docs/ARCHITECTURE.md` existe, avec un schéma et le trajet d'une requête.
- Vous avez une liste de zones à risque, avec des fichiers et des lignes.
- Vous savez dire ce que l'outil essayé apporte, ou non, par rapport à la méthode.

## Ce qu'il y a à trouver

Quatre zones à risque. La liste est dans `exemple/zones-a-risque.md` : regardez-la après avoir cherché. `exemple/ARCHITECTURE.md` est un document possible.

## Sur votre projet

- Les cinq questions marchent sur n'importe quelle base de code. Changez seulement la requête de la question 2.
- Sur une grosse base, ne demandez pas « décris tout ». Donnez un dossier, ou un point d'entrée.
- Pour une analyse d'impact, la question 5 suffit : « Si je change X, qu'est-ce qui casse ? Appelants, tables, écrans. Cite les fichiers et les lignes. »
- Pour du Delphi ou du WinDev : même méthode. Demandez d'abord les règles métier d'une unité, avec les lignes, avant toute réécriture.
