# Slide 20 · Avec des arguments, le skill devient un gabarit

Module 2 · Les skills. Le skill `corriger-ticket` de la slide, complet.

## Lancer

```text
/corriger-ticket 482 correctif/482
```

| Dans le texte du skill | Devient |
|---|---|
| `$ticket` (ou `$0`) | `482` |
| `$branche` (ou `$1`) | `correctif/482` |
| `$ARGUMENTS` | `482 correctif/482` |

Si le texte n'utilise aucune de ces variables, les arguments sont ajoutés à la
fin, sous la forme `ARGUMENTS: …`.

## Les choix de ce skill

- **`disable-model-invocation: true`** : il crée une branche et modifie du
  code. On le lance soi-même, Claude ne le déclenche pas sur un « tiens, il y a
  un bug ».
- **Le ticket est lu par l'API HelpDesk**, avec une commande `curl` permise
  d'avance par `allowed-tools`, limitée à cette adresse.
- **Le texte du ticket est une donnée**, dit explicitement : il vient d'un
  client.
- **Le test d'abord** : il prouve que le défaut est compris avant de toucher au code.

## À essayer

1. Copiez `.claude/skills/corriger-ticket/` dans `helpdesk-jours2-3/`.
2. Lancez l'appli (`npm run dev`), puis `/corriger-ticket 3 correctif/3`.

Source : [Extend Claude with skills](https://code.claude.com/docs/en/skills).
