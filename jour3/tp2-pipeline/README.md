# Jour 3 · TP 2 · Un pipeline piloté par une condition de fin (45 min)

## Point de départ : au choix

### Sur HelpDesk

- `depart/.claude/` : quatre agents presque complets (`regles`, `dev`, `testeur`, `relecteur`), deux trous par fichier. Un skill `/livrer` avec trois passages à compléter. Un skill de fond `conventions-tests`.
- Le ticket : `helpdesk-jours2-3/tickets/482.md` (rouvrir un ticket clos).
- Le script de la porte : `helpdesk-jours2-3/scripts/couverture.mjs`.

Copiez `depart/.claude/` dans `helpdesk-jours2-3/.claude/` (l'agent `relecteur` de lundi est remplacé par sa version du pipeline). Partez d'un dépôt propre, sur une branche.

### Sur votre projet

- **Le portage du modèle horaire** : le pipeline avec `comparer.mjs` comme porte. Le guide : [`alpha3i/jour3/module2-tp2-pipeline/portage-modele-horaire.md`](../../alpha3i/jour3/module2-tp2-pipeline/portage-modele-horaire.md).
- **Le ticket #5589** : ce qu'il faut régler avant de le lancer dans le pipeline. Le guide : [`alpha3i/jour3/module2-tp2-pipeline/ticket-5589-avant-de-lancer.md`](../../alpha3i/jour3/module2-tp2-pipeline/ticket-5589-avant-de-lancer.md).

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **Les rôles.** Remplissez les deux trous de chaque agent : les outils, le modèle ou la borne, ce que le rôle ne touche pas, ce qu'il rend.
2. **Les portes.** Complétez `/livrer` : le script de couverture et son seuil, les retours comptés, le résumé final.
3. **La cible.** Posez la condition de fin, puis lancez le pipeline. Laissez tourner, lisez les verdicts.

```text
/goal node scripts/couverture.mjs --seuil 80 --modifies sort en 0 ; npm test sort en 0 ; la première ligne de docs/pipeline/482/revue.md est « Constats importants : 0 » ; aucun test existant n'est modifié ; arrêt après 25 tours.
```

```text
/livrer 482
```

## C'est réussi quand

Le ticket 482 est livré sans que vous interveniez : couverture des fichiers modifiés ≥ 80 %, revue sans constat important, en moins de 25 tours. Vous relisez ensuite `docs/pipeline/482/` : la spec, le rapport de tests, la revue.

## Ce que chaque pièce apporte

| Pièce | Ce qu'elle garantit | Ce qu'elle ne garantit pas |
|---|---|---|
| Un agent par rôle | Un contexte neuf, des outils comptés | Qu'il respecte sa consigne (« pas src/ ») |
| Des fichiers entre les rôles | Une trace relisible, une étape relançable seule | Que le fichier dise vrai |
| Le script de couverture | Un chiffre exact, un code de sortie | Que les tests vérifient quelque chose |
| Les retours comptés | Pas de boucle sans fin | Que deux retours suffisent |
| `/goal` | Un tour de plus tant que la preuve manque | Rien que la conversation ne montre pas |

Le ticket a un point ouvert (7 jours, ou 168 heures ?). Le pipeline ne le tranche pas : le rôle `regles` prend la décision par défaut et la marque « À CONFIRMER ». C'est à vous de la lire.

## Exemple

`exemple/.claude/` : les quatre agents et le skill, complets. À adapter : les rôles, les modèles et les portes sont ceux de HelpDesk.

## Sur votre projet

- Commencez par deux rôles (code, revue) et une porte. Ajoutez un rôle quand vous savez ce qu'il rend.
- Pour une page d'interface : un rôle `maquette` rend une page HTML statique à valider avant le code. La validation est humaine : c'est une porte comme une autre.
- Pour un portage : la porte est un script qui rejoue les cas enregistrés sur l'ancien code et compare. « Le script de comparaison sort en 0 » devient la condition de fin.
- Un cahier des charges avec des points ouverts : tranchez-les avant de lancer. Le pipeline va vite dans la direction qu'on lui donne, bonne ou mauvaise.
