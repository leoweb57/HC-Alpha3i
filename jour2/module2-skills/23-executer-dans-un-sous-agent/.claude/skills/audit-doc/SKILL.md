---
name: audit-doc
description: Compare la documentation de l'API (docs/API.md) aux routes réellement déclarées dans le code, et liste les écarts. À utiliser quand on demande si la doc est à jour.

# context: fork → le skill s'exécute dans un sous-agent, avec son propre contexte.
# Les dizaines de fichiers lus pour comparer ne remplissent pas votre conversation :
# seul le rapport final revient.
context: fork

# Le type de sous-agent. Explore : lecture seule, rapide. On peut aussi nommer
# un agent de .claude/agents/ (par exemple relecteur).
agent: Explore

# Avec context: fork, true par défaut : le sous-agent tourne en arrière-plan.
# false : la session attend le résultat avant de continuer.
background: false
---

Compare `docs/API.md` aux routes du projet (`src/routes/`).

Pour chaque écart, une ligne :
`fichier:ligne · ce que dit la doc · ce que fait le code`

Trois sortes d'écarts :
- une route documentée qui n'existe pas ;
- une route du code absente de la doc ;
- un paramètre, un code de retour ou un format qui diffère.

Ne modifie rien. Termine par le nombre d'écarts, par sorte.
