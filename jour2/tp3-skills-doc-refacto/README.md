# Jour 2 · TP 3 · Un skill de documentation ou de refactorisation (25 min)

## Point de départ : au choix

### Sur HelpDesk

Voir « Pour essayer sur HelpDesk », plus bas.

### Sur votre projet

- **Cas de test** : un skill qui écrit un cas par critère d'acceptation d'un ticket. Le guide : [`alpha3i/jour2/module2-tp3-skills/cas-de-test/SKILL.md`](../../alpha3i/jour2/module2-tp3-skills/cas-de-test/SKILL.md).
- **Cahier des charges, spécifique ERP** : un skill qui part d'une demande, ou de votre gabarit de spécifique. Le guide : [`alpha3i/jour2/module2-tp3-skills/`](../../alpha3i/jour2/module2-tp3-skills/).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Choisir.** `/documenter`, `/refactorer`, ou la tâche répétitive de votre équipe.
2. **Écrire.** L'en-tête, les arguments, quatre étapes au plus. Appliquez les règles de rédaction du module 1 : une consigne par phrase, à l'impératif, la raison quand elle n'est pas évidente.
3. **Relire.** Votre voisin passe le skill aux huit questions de `huit-questions.md`. Puis une session neuve, avec et sans le skill.

Pour essayer sur HelpDesk :

- `/documenter src/services` après avoir traité le ticket 483, ou après `git apply jour2/tp1-prompts/changement.patch`
- `/refactorer src/services/penalite.ts`

## C'est réussi quand

Vous avez un skill utilisable demain, relu par quelqu'un d'autre, et vous savez ce qu'il apporte par rapport à une demande libre.

## Exemples

`exemple/.claude/skills/documenter/` et `exemple/.claude/skills/refactorer/`. Deux exemples à adapter, pas deux modèles : le gabarit de doc et les règles de refactorisation sont ceux de HelpDesk.

## Deux familles de skills

| | Référence | Procédure |
|---|---|---|
| Exemple | des conventions, un gabarit | `/refactorer`, `/livrer` |
| Déclenchement | par Claude, quand le sujet arrive | par vous seulement : `disable-model-invocation: true` |
| Risque | chargé trop souvent | lancé au mauvais moment |

## Sur votre projet

- Un skill de cas de test : il lit les critères d'acceptation d'un ticket (« étant donné, quand, alors ») et écrit un cas par critère, dans votre format. Les points encore ouverts du ticket vont dans une liste à part, pas dans des cas inventés.
- Un skill de spécifique : il part de votre gabarit de développement spécifique, pose les questions qui manquent, puis écrit.
- Si le skill doit suivre une charte, joignez la charte comme fichier annexe plutôt que de la résumer dans le `SKILL.md`.
