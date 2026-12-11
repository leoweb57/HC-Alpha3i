# Slide 68 · Demander votre accord

Module 6 · Aller plus loin avec les hooks. Un hook n'est pas obligé de choisir
entre « passe » et « bloqué ». En répondant en JSON (code 0), il peut :

| `permissionDecision` | Effet |
|---|---|
| `"allow"` | L'appel passe sans demander |
| `"deny"` | Refusé. `permissionDecisionReason` est envoyé à Claude |
| `"ask"` | La fenêtre d'accord s'ouvre. `permissionDecisionReason` vous est affiché |
| `"defer"` | Le hook s'abstient : les règles de permission habituelles décident |

Deux autres champs, dans le même `hookSpecificOutput` :

- `additionalContext` : un texte ajouté au contexte de Claude ;
- `updatedInput` : remplace l'appel. Donnez tous les champs, pas seulement celui que vous changez.

Champs valables pour tous les événements, au premier niveau du JSON :
`continue` (`false` arrête Claude), `stopReason`, `systemMessage` (un
avertissement affiché à l'utilisateur).

## À essayer

Dans `helpdesk/`, demandez « pousse sur main » : la fenêtre d'accord affiche
« Push sur main : à confirmer ».

Source : [Hooks reference](https://code.claude.com/docs/en/hooks).
