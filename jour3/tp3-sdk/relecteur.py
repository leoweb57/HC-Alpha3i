"""Le relecteur du pipeline, lancé par un script : la même boucle que dans le terminal, configurée ici.

Usage, depuis jour3/tp3-sdk : python relecteur.py [dossier du projet] [base Git]
Il faut une clé API dans ANTHROPIC_API_KEY, et : pip install claude-agent-sdk
"""

import asyncio
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

from claude_agent_sdk import AssistantMessage, ClaudeAgentOptions, ResultMessage, TextBlock, ToolUseBlock, query

ICI = Path(__file__).parent
projet = Path(sys.argv[1] if len(sys.argv) > 1 else ICI / "../../helpdesk").resolve()
base = sys.argv[2] if len(sys.argv) > 2 else "HEAD"
consignes = (ICI / "REVIEW.md").read_text(encoding="utf-8")

# Les réglages à faire varier pendant le TP.
MODELE = "sonnet"
OUTILS = ["Read", "Grep", "Glob", "Bash(git diff *)"]
TOURS_MAX = 15
BUDGET_MAX = 0.5  # dollars


async def relire() -> int:
    debut = time.monotonic()
    code = 0
    options = ClaudeAgentOptions(
        cwd=str(projet),
        model=MODELE,
        allowed_tools=OUTILS,  # pré-autorisés
        permission_mode="dontAsk",  # tout le reste est refusé, sans question
        system_prompt={"type": "preset", "preset": "claude_code", "append": consignes},
        max_turns=TOURS_MAX,
        max_budget_usd=BUDGET_MAX,
    )
    consigne = f"Relis le diff entre {base} et l'état courant (git diff {base}). Rends les constats."
    async for message in query(prompt=consigne, options=options):
        if isinstance(message, AssistantMessage):
            for bloc in message.content:
                if isinstance(bloc, TextBlock):
                    print(bloc.text)
                elif isinstance(bloc, ToolUseBlock):
                    print(f"  [outil] {bloc.name}", file=sys.stderr)
        elif isinstance(message, ResultMessage):
            ligne = ";".join(
                [
                    datetime.now(timezone.utc).isoformat(timespec="seconds"),
                    MODELE,
                    message.subtype,
                    f"{message.num_turns} tours",
                    f"{time.monotonic() - debut:.1f} s",
                    f"{message.total_cost_usd or 0:.4f} $",
                ]
            )
            with open(ICI / "releve.csv", "a", encoding="utf-8") as releve:
                releve.write(ligne + "\n")
            print(f"\n{ligne}", file=sys.stderr)
            if message.subtype != "success":
                code = 2  # borne atteinte, ou erreur
    return code


if __name__ == "__main__":
    sys.exit(asyncio.run(relire()))
