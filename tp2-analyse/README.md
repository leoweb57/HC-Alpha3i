# TP 2 · Cartographier HelpDesk (20 min)

## Point de départ

Vous ne connaissez pas le code de `helpdesk/`. La documentation `docs/API.md` date de mars 2025.

## À faire

1. **Explorer.** En mode plan (Maj+Tab), posez les cinq questions de `questions.md`. Ne modifiez rien.
2. **Documenter.** Faites écrire `docs/ARCHITECTURE.md`, avec un schéma Mermaid des couches.
3. **Confronter.** « Compare docs/API.md au code des routes et liste les écarts. » Puis faites corriger la doc.

## C'est réussi quand

- `docs/ARCHITECTURE.md` existe, votre voisin l'a relu et y a retrouvé le trajet d'une requête.
- Vous avez une liste de zones à risque, avec des fichiers et des lignes.
- `docs/API.md` ne décrit plus que des routes qui existent.

## Ce qu'il y a à trouver

Trois écarts au moins entre la doc et le code, et deux zones à risque. La liste est dans `exemple/ecarts-et-risques.md` : regardez-la après avoir cherché.

## Sur votre projet

- Les cinq questions marchent sur n'importe quelle base de code. Changez seulement l'exemple de requête de la question 2.
- Sur une grosse base, ne demandez pas « décris tout ». Donnez un dossier, ou un point d'entrée.
- Pour une analyse d'impact, la question 5 suffit : « Si je change X, qu'est-ce qui casse ? Appelants, tables, écrans. Cite les fichiers et les lignes. »
- Pour du code Delphi ou WinDev : même méthode. Demandez d'abord les règles métier d'une unité, avec les lignes, avant toute réécriture.
