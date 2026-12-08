# TP 3 · Corriger, révéler, faire relire (20 min)

## Point de départ : au choix

### Sur HelpDesk

Dans `helpdesk/`, `npm test` affiche deux tests rouges. Un troisième bug existe, qu'aucun test ne montre : vous l'avez peut-être repéré au TP 2.

### Sur votre projet

- **myScore, le modèle horaire (Delphi)** : figez l'ancien code avec les sept cas relevés, et comparez ancien et nouveau avec `comparer.mjs`. Le guide : [`alpha3i/jour1/module3-tp3-figer/portage-modele-horaire.md`](../alpha3i/jour1/module3-tp3-figer/portage-modele-horaire.md).
- **AutoTest** : écrivez les premiers tests du service d'agents, en partant d'un défaut constaté.

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Corriger.** Donnez à Claude la sortie de `npm test`, pas votre impression. Un test à la fois : la pagination, puis les tickets en retard. Demandez la cause avant le correctif.
2. **Révéler.** Le bug caché est dans `src/services/priorite.ts`. Demandez d'abord le test qui le montre (il doit échouer), puis la correction.
3. **Faire relire.** Lancez `/code-review` sur vos corrections. Triez les constats : Important, Pre-existing, Nit.

## C'est réussi quand

- `npm test` : tous les tests passent, sans qu'aucun test existant ait été modifié.
- Un nouveau fichier `tests/priorite.test.ts` couvre le cas du ticket critique en retard.
- Vous savez dire, pour chaque constat de la revue, si vous le corrigez ou non, et pourquoi.

## Des prompts qui marchent

```text
Voici la sortie de npm test : [coller]. Explique la cause du premier échec, avec le fichier et la ligne.
Ne corrige pas encore.
```

```text
Dans src/services/priorite.ts, que renvoie prioriteEffective pour un ticket critique en retard ?
Écris d'abord le test qui le montre. Lance-le : il doit échouer. Corrige ensuite.
```

## S'il reste du temps : figer avant de réécrire

`src/services/penalite.ts` est le module à refactoriser. Avant d'y toucher :

```text
Écris des tests de caractérisation pour calculerPenalites : ils décrivent ce que le code fait
aujourd'hui, pas ce qu'il devrait faire. Couvre chaque branche. Ne modifie pas penalite.ts.
```

Puis, en mode plan : « Propose une refactorisation en petits pas. Les tests restent verts après chaque pas. »

## Exemple

`exemple/corrections.patch` contient les trois corrections et le nouveau test. Pour l'appliquer sur un dépôt propre, depuis la racine : `git apply tp3-debug-refacto/exemple/corrections.patch`.

## Sur votre projet

- Pas de test ? Le premier livrable est le test, pas le correctif. Commencez par les fonctions pures : un calcul, une conversion, un découpage de texte.
- Pour du code ancien à réécrire : un fichier de cas (entrée, sortie de l'ancien code) fige le comportement. Il servira de référence à la réécriture.
- Si le code ancien est dans un autre encodage qu'UTF-8 (Windows-1252 pour beaucoup de Delphi) : Claude Code le lit sans ses accents et le casserait en l'écrivant. Faites-lui lire une copie convertie en UTF-8, et n'écrivez jamais l'original par lui.
- Pour un incident : donnez les journaux à Claude (un fichier, pas un copier-coller de 2 000 lignes) et demandez une chronologie avant une cause.
