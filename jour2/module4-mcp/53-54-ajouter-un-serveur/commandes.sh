#!/usr/bin/env bash
# Ajouter un serveur MCP : les commandes des slides 53 et 54, à lancer une par une.

# ── GitLab : le serveur MCP de votre instance (slide 53) ──────────────────
# -s user : pour vous, dans tous vos projets. L'authentification se fait
# ensuite dans la session, avec /mcp.
claude mcp add -s user --transport http gitlab https://gitlab.exemple.fr/api/v4/mcp

# ── GitHub : le serveur distant, avec un jeton (slide 53) ─────────────────
# Le jeton est pris dans votre environnement : il n'apparaît pas en clair
# dans l'historique si vous l'avez exporté avant.
claude mcp add --transport http github https://api.githubcopilot.com/mcp/ \
  --header "Authorization: Bearer $GITHUB_TOKEN"

# ── Les trois formes (slide 54) ──────────────────────────────────────────
# Un serveur distant
claude mcp add --transport http notion https://mcp.notion.com/mcp

# Un serveur local, avec une variable d'environnement. Tout ce qui suit « -- »
# est la commande qui lance le serveur.
claude mcp add --env CLE=valeur --transport stdio meteo -- npx -y serveur-meteo

# Un serveur distant, avec un en-tête
claude mcp add --transport http api https://api.exemple.fr/mcp \
  --header "Authorization: Bearer $API_TOKEN"

# ── La portée ────────────────────────────────────────────────────────────
#   -s local    (par défaut) vous, ce projet
#   -s project  toute l'équipe : écrit dans .mcp.json, à commiter
#   -s user     vous, tous vos projets

# ── Ou l'alternative : un CLI ────────────────────────────────────────────
# Pour GitLab, glab fait souvent le même travail sans serveur MCP, et Claude
# sait déjà s'en servir : glab mr list, glab issue view 42…
