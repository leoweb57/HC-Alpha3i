# Jour 2 · Module 4 · TP 5 — Diagnostic sur la base de démonstration

Pour une autre requête que celle de l’exercice préparé. La base de démonstration ne contient pas de donnée client : elle peut être lue sans restriction. Les verrous restent utiles pour le jour où ce ne sera plus le cas.

## Les trois verrous

1. Un compte SQL en lecture seule, dédié. C'est la base qui refuse l'écriture.
2. Le serveur MCP en lecture seule, s'il a ce réglage. Sinon : `sqlcmd` avec ce compte, depuis un skill.
3. Une règle `ask` sur l'outil qui exécute du SQL : chaque requête se valide.

## Le prompt

```text
Sur la base de démonstration, la requête ci-dessous est lente. Je veux la cause, puis une proposition.
Ne modifie rien : ni index, ni données, ni procédure.

<requete>
[la requête, ou le nom de la procédure stockée]
</requete>

Dans cet ordre :
1. Décris les tables concernées : colonnes, clés, index, nombre de lignes.
2. Récupère le plan d'exécution estimé et lis-le : où part le temps ?
3. Propose au plus trois pistes, de la moins risquée à la plus risquée, avec ce que chacune change.
4. Dis ce que tu ne peux pas savoir sans les statistiques de production.
```
