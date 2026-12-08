# Claude Code · Jour 1 — travaux pratiques

Dépôt de la formation « Claude Code : étendre et automatiser » (Human Coders, Raphaël Léo).

## Ce que contient ce dépôt

| Dossier | Contenu |
|---|---|
| `helpdesk/` | L'appli d'exemple : des tickets de support, en TypeScript. Elle a des défauts volontaires |
| `tp1-contexte/` | Optimiser le contexte dans CLAUDE.md |
| `tp2-analyse/` | Cartographier une base de code |
| `tp3-debug-refacto/` | Corriger depuis un test rouge, révéler un bug, faire relire |
| `tp4-skill-verifier/` | Écrire un skill |
| `tp5-sous-agents/` | Un sous-agent relecteur, des explorations en parallèle |
| `tp6-reglages-hooks/` | Permissions et hooks |
| `tp7-claude-p/` | Claude Code dans un script |
| `alpha3i/` | Session du 14 au 17 décembre : les exemples adaptés aux cas d'Alpha 3i et d'Atelog, rangés par jour, module et TP |

Chaque dossier de TP a un `README.md` (le point de départ, ce qu'il faut faire, le critère de réussite) et un dossier `exemple/`.

## Les exemples sont des exemples

Les fichiers de `exemple/` sont un résultat possible, testé sur HelpDesk. Ce ne sont ni des corrigés, ni des fichiers à copier tels quels dans vos projets : un skill ou un hook ne devine pas vos outils. Chaque README se termine par « Sur votre projet » : ce qu'il faut remplacer pour l'adapter.

## Installer

```bash
git clone https://github.com/leoweb57/HC-Claude-Code.git
cd HC-Claude-Code/helpdesk
npm install
npm test          # deux tests échouent : c'est le point de départ du TP 3
npm run dev       # http://localhost:3000
```

Il faut : Node 20 ou plus, Git, Claude Code à jour (`claude --version`, puis `claude update`). Sous Windows : Git for Windows, pour que les skills et les hooks disposent de Git Bash.

Lancez toujours `claude` depuis `helpdesk/` : c'est la racine du projet pour CLAUDE.md, les règles, les skills et les hooks.

## Pratique guidée du module 7 : Playwright

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

Puis, HelpDesk lancé dans un autre terminal : « Ouvre http://localhost:3000 et crée un ticket critique. Le badge de priorité est-il correct ? »

## Vos cas

Les TP se font sur HelpDesk ou sur votre propre code. Sur votre code, gardez le critère de réussite du TP et remplacez le point de départ.

## Licence

Supports de formation. © 2026 Raphaël Léo. Réutilisation libre dans vos équipes ; pas de revente.
