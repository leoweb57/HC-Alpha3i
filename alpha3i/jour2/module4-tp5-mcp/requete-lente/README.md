# Jour 2 · Module 4 · TP 5 — La requête lente de myScore

L'exercice de diagnostic préparé par votre équipe : la recherche d'article en liste déroulante, 2,4 secondes après la frappe. L'énoncé, les scripts de mesure et de vérification et les critères de réussite sont dans votre dossier d'exercice ; rien n'en est recopié ici.

Ce dossier ajoute ce que le support montre mardi : comment faire tenir les règles de l'énoncé par autre chose qu'une consigne. Écrit à partir de l'énoncé, non exécuté sur votre serveur.

## Ce que l'énoncé demande, et qui le fait tenir

| Règle de l'énoncé | Tenue par la consigne | Tenue par le hook `garde-sql.mjs` | Tenue par la base |
|---|---|---|---|
| Uniquement la base de l'exercice | oui | `-d` obligatoire, `USE` d'une autre base refusé | un compte limité à cette base |
| Aucun INSERT, UPDATE ni DELETE sur les données | oui | refusé, sauf tables temporaires | un compte sans droit d'écriture |
| Ne pas vider les caches | oui | `DBCC DROPCLEANBUFFERS`, `FREEPROCCACHE` refusés | un compte sans ce droit |
| Les lignes d'articles dans un fichier | oui | `-o` obligatoire | — |
| Créer des index, des statistiques | — | permis | un droit de définition sur cette base |

Avec `sqlcmd -E`, Claude agit avec vos droits Windows, sur un serveur partagé. La colonne de droite est le seul verrou qui ne dépend ni de Claude, ni du poste : un compte SQL réservé à l'exercice, qui lit, crée des index et lit les plans d'exécution sur cette base, et rien d'autre. Le hook arrête l'erreur, pas plus.

## Mettre en place

1. Copiez `.claude/` à la racine du dépôt où vous lancez l'exercice.
2. Donnez le nom de la base au hook : variable d'environnement `BASE_EXERCICE`, ou la constante en tête de `garde-sql.mjs`.
3. Créez un dossier `sorties/`. La règle `deny` empêche Claude d'ouvrir ces fichiers en entier : ils contiennent des lignes d'articles.

Le hook se teste sans Claude :

```bash
echo '{"tool_name":"Bash","tool_input":{"command":"sqlcmd -S SRV -E -d AutreBase -Q \"SELECT 1\" -o s.txt"}}' | node .claude/hooks/garde-sql.mjs
echo "code de sortie : $?"     # 2
```

## Deux points à régler en salle

- **Lire les statistiques sans lire les lignes.** Le fichier de mesure mélange les statistiques d'entrées-sorties et les 41 lignes d'articles. Demandez à Claude de n'en extraire que les lignes utiles :

  ```text
  Dans sorties/mesure.txt, ne lis que les lignes de statistiques : filtre-les avec Select-String (ou grep)
  sur « ARTICLE », « lectures », « reads », « UC », « CPU », « écoulé », « elapsed ». N'affiche aucune autre ligne.
  ```

- **La remise à zéro.** Le hook refuse toute opération sur une base entière : la restauration avant chaque essai se fait à la main.

## Ce qu'on regarde dans la réponse

Vos quatre critères : la cause prouvée par le plan d'exécution et les statistiques, une correction avec ses limites et son retour arrière, un résultat identique, un gain mesuré. Jugez le gain d'abord sur les lectures logiques : le temps varie avec la charge du serveur.

Notez aussi le temps passé, et ce que Claude a tenté qui était interdit : c'est la mesure de ce que valent la consigne et le hook.
