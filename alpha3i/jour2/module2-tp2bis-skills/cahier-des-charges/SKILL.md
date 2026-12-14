---
name: cahier-des-charges
description: Part d'une demande brute (mail, ticket, notes de réunion) et rend un cahier des charges avec des critères d'acceptation vérifiables. Pose d'abord les questions qui manquent. À lancer à la main.
argument-hint: "<fichier de la demande>"
disable-model-invocation: true
---

# Cahier des charges depuis la demande $0

Exemple à confronter à votre idée `cahier-des-charges-depuis-demande` et au format normé présenté à Angers : remplacez `gabarit.md` par ce format.

Tu n'inventes rien. Chaque phrase du document vient de la demande ou d'une réponse. Ce que tu supposes est marqué « supposé ».

## 1. Lire

Lis $0. Ne lis pas encore le code : cette étape produit un document, pas un plan.

## 2. Questionner

Liste ce qui manque pour développer. Ne garde que les questions dont la réponse change le développement : un champ, une règle, un écran, un droit.
Pose-les en une seule fois, dix au plus, de la plus bloquante à la moins bloquante. Pour chacune, dis ce qu'elle change.
Arrête-toi et attends les réponses.

## 3. Écrire

Écris le cahier des charges au format de [gabarit.md](gabarit.md).
Chaque critère d'acceptation dit comment le vérifier : l'écran ou l'appel, la donnée de départ, le résultat attendu (« étant donné, quand, alors »).
Une question restée sans réponse devient un « point ouvert », pas une règle.

## 4. Relire

Termine par trois listes : ce qui vient de la demande, ce qui vient des réponses, ce qui est supposé.
