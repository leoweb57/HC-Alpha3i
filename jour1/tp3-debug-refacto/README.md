# TP 3 · Déboguer, tester, refactoriser : essayer les outils (20 min)

## Point de départ : au choix

### Sur HelpDesk

Dans `helpdesk/`, `npm test` affiche deux tests rouges. Un troisième bug existe, qu'aucun test ne montre : vous l'avez peut-être repéré au TP 2.

### Sur votre projet

- **myScore, le modèle horaire (Delphi)** : figez l'ancien code avec les sept cas relevés, et comparez ancien et nouveau avec `comparer.mjs`. Le guide : [`alpha3i/jour1/module3-tp3-figer/portage-modele-horaire.md`](../../alpha3i/jour1/module3-tp3-figer/portage-modele-horaire.md).
- **AutoTest** : écrivez les premiers tests du service d'agents, en partant d'un défaut constaté.

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## L'idée

Essayer chaque méthode et chaque outil, voir ce qu'il apporte. On n'installe rien de durable : skills, agents et pipelines viennent mardi et mercredi.

## Avant de commencer : les plugins

```bash
claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install code-simplifier@claude-plugins-official --scope user
```

Constaté le 8 décembre : sans la première commande, le plugin est introuvable. Installé avec `--scope project`, il n'a pas été chargé.

## À faire

1. **Déboguer (7 min).** Donnez le contexte, pas une impression : la sortie de `npm test`. Cadrez : constaté, attendu, critère d'acceptation. Demandez la cause avant le correctif. Puis le bug caché de `src/services/priorite.ts` : le test qui le montre d'abord, la correction ensuite.
2. **Tester (3 min).** `/verify GET /tickets?page=2&parPage=10 doit renvoyer les tickets 11 à 20`. Claude lance le serveur, interroge l'API et rend un verdict avec la preuve.
3. **Refactoriser (7 min).** Sur `src/services/penalite.ts`, au choix :
   - `/simplify src/services/penalite.ts` (intégré) ;
   - « Utilise l'agent code-simplifier sur src/services/penalite.ts » (plugin).

   Lancez `npm test` avant et après : les tests qui passaient passent toujours.
4. **Faire relire (3 min).** `/code-review` sur vos changements. Triez : Important, Pre-existing, Nit.

## C'est réussi quand

- Les deux tests rouges et le bug caché sont corrigés, avec un nouveau test pour le bug caché.
- `penalite.ts` est refactorisé, et les mêmes tests passent avant et après.
- Vous savez dire ce que chaque outil essayé vous a apporté.

## Ce qu'on a mesuré sur HelpDesk (8 décembre)

| Outil | Ce qu'il a fait | Durée | Coût |
|---|---|---|---|
| `/verify` | Lancé le serveur, interrogé l'API, verdict ÉCHEC : la page 2 renvoie 480 à 483 | 1 min | 0,70 $ |
| `/simplify` | `penalite.ts` en un tableau de barèmes, comportement comparé sur 20 000 cas | 1 min 40 | 1,40 $ |
| agent code-simplifier | La même refactorisation, mêmes 18 tests verts avant et après | 2 min 20 | 1,20 $ |
| `/batch` | Sur une petite tâche (des JSDoc), a fait le travail lui-même, sans sous-agents | 1 min | 0,55 $ |

`/batch` sert aux gros changements (5 à 30 unités en parallèle) : pas dans ce TP. `code-modernization` demande trois commandes de préparation avant la première analyse : à découvrir chez soi, pas en 20 minutes.

## Des prompts qui marchent

```text
Voici la sortie de npm test : [coller]. Explique la cause du premier échec, avec le fichier et la ligne.
Ne corrige pas encore.
```

```text
Dans src/services/priorite.ts, que renvoie prioriteEffective pour un ticket critique en retard ?
Écris d'abord le test qui le montre. Lance-le : il doit échouer. Corrige ensuite.
```

## Exemple

`exemple/corrections.patch` contient les trois corrections et le nouveau test. Pour l'appliquer sur un dépôt propre, depuis la racine : `git apply jour1/tp3-debug-refacto/exemple/corrections.patch`.

## Sur votre projet

- Pas de test ? Le premier livrable est le test, pas le correctif. Commencez par les fonctions pures : un calcul, une conversion, un découpage de texte.
- Pour du code ancien à réécrire : un fichier de cas (entrée, sortie de l'ancien code) fige le comportement. Il servira de référence à la réécriture.
- Si le code ancien est dans un autre encodage qu'UTF-8 (Windows-1252 pour beaucoup de Delphi) : Claude Code le lit sans ses accents et le casserait en l'écrivant. Faites-lui lire une copie convertie en UTF-8, et n'écrivez jamais l'original par lui.
- Pour un incident : donnez les journaux à Claude (un fichier, pas un copier-coller de 2 000 lignes) et demandez une chronologie avant une cause.
