#!/usr/bin/env bash
# Brancher un serveur MCP : les commandes, à lancer une par une dans un terminal
# (pas dans Claude). Ce fichier n'est pas fait pour être exécuté d'un bloc.

# ── Ajouter ──────────────────────────────────────────────────────────────
# Un serveur local (stdio) : Claude Code lance le programme qui suit « -- ».
claude mcp add playwright -- npx -y @playwright/mcp@latest

# La portée, avec -s (ou --scope) :
#   local   (par défaut) vous, ce projet ; rangé dans ~/.claude.json
#   project              toute l'équipe ; écrit dans .mcp.json, à commiter
#   user                 vous, tous vos projets
claude mcp add -s project playwright -- npx -y @playwright/mcp@latest

# Un serveur distant (http), avec un en-tête d'authentification.
claude mcp add --transport http gitlab https://gitlab.com/api/v4/mcp \
  --header "Authorization: Bearer $GITLAB_TOKEN"

# Un serveur local qui a besoin d'une variable d'environnement.
claude mcp add --env API_KEY=xxx --transport stdio meteo -- npx -y serveur-meteo

# ── Consulter et retirer ─────────────────────────────────────────────────
claude mcp list                  # tous les serveurs, avec leur état
claude mcp get playwright        # le détail d'un serveur
claude mcp remove playwright     # le retirer
claude mcp reset-project-choices # oublier vos accords pour les serveurs de .mcp.json

# Dans une session : /mcp affiche l'état des serveurs et permet de s'authentifier.
