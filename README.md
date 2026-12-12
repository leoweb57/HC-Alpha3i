# Claude Code · Alpha 3i et Atelog — travaux pratiques

Dépôt de la formation Claude Code du 14 au 17 décembre 2026 (Human Coders, Raphaël Léo) : les trois jours de TP, l'appli d'exemple et les exemples adaptés à vos cas.

## Ce que contient ce dépôt

| Dossier | Contenu |
|---|---|
| `helpdesk/` | L'appli d'exemple pour lundi : des tickets de support, en TypeScript, avec des défauts volontaires |
| `helpdesk-jours2-3/` | La même appli dans l'état de fin de lundi, pour mardi et mercredi : tests verts, dossier `.claude/` équipé |
| `jour1/` | Lundi, utiliser : `tp1-contexte` à `tp7-claude-p`, et les exemples des slides par module |
| `jour2/` | Mardi, outiller : prompts, skills, plugin, MCP, et les exemples des slides par module |
| `jour3/` | Mercredi, orchestrer : modèles, pipeline, headless, CI, plan de test, la fiche de discussion, et les exemples des slides par module |
| `alpha3i/` | Les exemples adaptés à vos cas, rangés par jour, module et TP |

Chaque jour a un `README.md` qui liste les exemples des slides, slide par slide : les dossiers `moduleN-…/` contiennent le code complet et commenté de ce que les slides montrent en abrégé.

Chaque dossier de TP a un `README.md` : le point de départ (sur HelpDesk ou sur votre projet), ce qu'il faut faire, le critère de réussite, puis « Sur votre projet ».

## Les exemples sont des exemples

Les dossiers `exemple/` contiennent un résultat possible, essayé sur HelpDesk. Ce ne sont ni des corrigés, ni des fichiers à copier tels quels dans vos projets. Un skill, un hook ou un agent ne devine pas vos outils : remplacez les commandes, les chemins et les règles par les vôtres.

Ce qui n'a pas été exécuté est signalé dans le README du TP : les jobs de CI, en particulier.

## Installer

```bash
git clone https://github.com/leoweb57/HC-Alpha3i.git
cd HC-Alpha3i/helpdesk
npm install
npm test          # deux tests échouent : c'est le point de départ du TP 3 de lundi
npm run dev       # http://localhost:3000
```

Mardi et mercredi, même chose dans `helpdesk-jours2-3/` : tous les tests passent.

Il faut : Node 20 ou plus, Git, Claude Code à jour (`claude --version`, puis `claude update`). Sous Windows : Git for Windows, pour que les skills et les hooks disposent de Git Bash. Pour le TP 4 de mercredi (la revue en CI) : une clé API Anthropic.

Lancez toujours `claude` depuis le dossier de l'appli (`helpdesk/` ou `helpdesk-jours2-3/`) : c'est la racine du projet pour CLAUDE.md, les règles, les skills et les hooks.

## Pratique guidée du module 7 de lundi : Playwright

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

Puis, HelpDesk lancé dans un autre terminal : « Ouvre http://localhost:3000 et crée un ticket critique. Le badge de priorité est-il correct ? »

## Licence

Supports de formation. © 2026 Raphaël Léo. Réutilisation libre dans vos équipes ; pas de revente.
