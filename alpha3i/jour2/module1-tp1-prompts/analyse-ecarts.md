# Jour 2 · Module 1 · TP 1 — Analyse d’écarts : du besoin d’un client au paramétrage

Un exemple pour le parcours B du TP 1 de mardi. Écrivez d'abord votre prompt, puis comparez : celui-ci n'est pas à copier, il n'a pas été essayé sur un vrai dossier. La structure est celle du support : le pourquoi, la tâche, la matière balisée, le périmètre, le format, la question à la fin.

```text
Je prépare le paramétrage de CIMAG pour un nouveau client. Je dois savoir ce que le standard couvre
déjà, ce qui demande du paramétrage, et ce qui demande un développement spécifique : c'est ce qui
fait le chiffrage.

<besoin_client>
[le document du client, ou son compte rendu d'atelier]
</besoin_client>

<existant>
[la description des modules et des paramètres concernés, ou le chemin des fichiers à lire]
</existant>

<regles>
- Classe chaque besoin : couvert par le standard, couvert par paramétrage, spécifique, à clarifier.
- Pour « paramétrage » : cite le paramètre et sa valeur. Si tu ne le trouves pas dans l'existant, classe « à clarifier ».
- N'invente ni module, ni paramètre. Un doute va dans « à clarifier », avec la question à poser au client.
</regles>

<format>
Un tableau : besoin, classement, justification (avec la source), action.
Puis la liste des questions pour le client, dix au plus, de la plus bloquante à la moins bloquante.
</format>

Quels sont les écarts entre ce besoin et l'existant ?
```

Quand le prompt a servi trois fois, il devient un skill : `/analyse-ecarts <dossier du client>`, puis un second, `/parametrage <client> <module>`, qui produit le script à partir du tableau validé.
