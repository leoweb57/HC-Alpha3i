---
name: cas-de-test
description: Écrit les cas de test d'un ticket à partir des critères d'acceptation de son cahier des charges. Pour « écris les cas de test du ticket », « prépare la recette ».
argument-hint: "<fichier du cahier des charges>"
disable-model-invocation: true
---

# Cas de test du cahier des charges $0

1. Lis $0. Relève les critères d'acceptation (CA1, CA2…), le périmètre, le hors périmètre, les points ouverts.
2. Écris un cas de test par critère, au format de [gabarit-cas.md](gabarit-cas.md). Reprends le « étant donné, quand, alors » du critère : ne le reformule pas.
3. N'écris aucun cas pour le hors périmètre.
4. Pour chaque point ouvert, n'invente pas la règle. Ajoute une ligne dans une section « À trancher avant la recette », avec le critère concerné.
5. Termine par un tableau : critère, cas de test, automatisable ou à la main.

Si un critère ne peut pas se vérifier tel qu'il est écrit, dis-le au lieu d'écrire un cas flou.
