# TP 2 · Cartographier HelpDesk (20 min)

## Point de départ : au choix

### Sur HelpDesk

Vous ne connaissez pas le code de `helpdesk/`. Vous voulez le comprendre et en tirer une documentation.

### Sur votre projet

- **myScore, le modèle horaire (Delphi)** : faites expliquer les trois unités, puis extraire les règles métier, avec fichier et ligne. Le guide : [`alpha3i/jour1/module2-tp2-analyse/portage-modele-horaire.md`](../../alpha3i/jour1/module2-tp2-analyse/portage-modele-horaire.md).
- **AutoTest** : cartographiez le service d'agents : couches, points d'entrée, trajet d'un `POST /run`.

Votre code reste dans votre dépôt d'exercices : il n'est pas dans ce dépôt public.

## À faire

1. **La méthode (10 min).** En mode plan (Maj+Tab), posez les cinq questions de `questions.md`, du macro au micro. Puis faites écrire `docs/ARCHITECTURE.md`, avec un schéma Mermaid des couches.
2. **Un outil (7 min).** Sur le même code, essayez un outil au choix :
   - `code-modernization` (plugin officiel) : `/code-modernization:modernize-map` ou `/code-modernization:modernize-extract-rules`. Le résultat est dans `analysis/`.
   - `feature-dev` (plugin officiel) : « Launch code-explorer to trace how GET /tickets works ». Le résultat est dans la conversation.
   - Archify (skill communautaire, [archify.si](https://archify.si)) : « Analyze this repository, then use archify to create a high-level runtime architecture diagram ».
3. **Comparer (3 min).** Qu'est-ce que l'outil a trouvé en plus, ou raté, par rapport à votre document ?

## C'est réussi quand

- `docs/ARCHITECTURE.md` existe, avec un schéma et le trajet d'une requête.
- Vous avez une liste de zones à risque, avec des fichiers et des lignes.
- Vous savez dire ce que l'outil essayé apporte, ou non, face à la méthode.

## Ce qu'il y a à trouver

Quatre zones à risque. La liste est dans `exemple/zones-a-risque.md` : regardez-la après avoir cherché.

## Sur votre projet

- Les cinq questions marchent sur n'importe quelle base de code. Changez seulement l'exemple de requête de la question 2.
- Sur une grosse base, ne demandez pas « décris tout ». Donnez un dossier, ou un point d'entrée.
- Pour une analyse d'impact, la question 5 suffit : « Si je change X, qu'est-ce qui casse ? Appelants, tables, écrans. Cite les fichiers et les lignes. »
- Pour du code Delphi ou WinDev : même méthode. Demandez d'abord les règles métier d'une unité, avec les lignes, avant toute réécriture.
