#!/usr/bin/env bash
# Remet HelpDesk dans l'état d'avant /livrer 482, sans toucher à .claude/.
# Usage, depuis helpdesk-jours2-3/ : bash ../jour3/tp3-headless/exemple/remettre-a-zero.sh
set -e
git restore src tests docs        # annule les modifications de src/, tests/ et docs/
git clean -fdq src tests docs     # supprime ce qui a été créé, dont docs/pipeline/482/
git status --short
