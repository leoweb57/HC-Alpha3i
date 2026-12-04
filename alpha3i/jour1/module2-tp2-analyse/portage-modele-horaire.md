# Jour 1 · Module 2 · TP 2 — Portage du modèle horaire : expliquer, extraire les règles

Les étapes 1 et 2 de votre chaîne de portage, sur l'exercice 1a. À lancer à la racine du dossier de l'exercice.

## Avant de commencer

1. **Les règles de référence ne se donnent pas à Claude.** Les réglages du TP 6 (`jour1/module6-tp6-hooks/portage/`) interdisent la lecture de `resultat-a-la-main/`.
2. **L'encodage.** Les `.pas` sont en Windows-1252. Claude Code les lit comme de l'UTF-8 : chaque lettre accentuée devient un caractère de remplacement. Le code reste lisible, les commentaires et les libellés sont abîmés. Pour la lecture, faites une copie en UTF-8 hors du dépôt ; les numéros de ligne sont les mêmes.

   ```bash
   mkdir -p ../lecture-utf8 && for f in source-delphi/*.pas; do iconv -f WINDOWS-1252 -t UTF-8 "$f" > "../lecture-utf8/$(basename "$f")"; done
   ```

   N'écrivez jamais un `.pas` par Claude : c'est le sens de votre hook `garde-cp1252`.

## Étape 1 : expliquer

```text
Explique le calcul des créneaux à ouvrir, pour ses deux points d'entrée (« Appliquer le modèle »
et le traitement quotidien). Cite chaque fichier traversé et les lignes.
N'écris aucun code. Ne modifie rien.
```

## Étape 2 : extraire les règles

```text
Extrais les règles métier de ce calcul. Écris regles.md : les règles numérotées, une par ligne de
tableau, chacune avec le fichier et les lignes qui la portent. Ajoute une section « Comportements
discutables » : ce que le code fait et qui ressemble à un oubli, sans le corriger. Ajoute une
section « Ce que je n'ai pas pu vérifier ».
```

## C'est réussi quand

Sans Claude, vous avez comparé `regles.md` aux 16 règles de référence, en trois colonnes : retrouvée, manquée, mal comprise. Les deux comportements discutables de la référence sont signalés, pas corrigés. Les constats que Claude ajoute sont triés : vrai, faux, sans objet.
