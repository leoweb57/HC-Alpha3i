# Jour 3 · TP 1 · Trois réglages, une tâche (15 min)

## Ce que vous allez faire

Donner la même tâche, depuis le même point de départ, à plusieurs réglages : un modèle, un niveau d'effort, un advisor ou pas. Un réglage par groupe. Chacun relève ce que son réglage a coûté et ce qu'il a produit, puis on met les lignes côte à côte.

La question à la fin : pour ce genre de tâche, quel réglage vaut son prix ?

| Étape | Ce que vous faites |
|---|---|
| 1. Préparer | Un dépôt propre, le skill `/refactorer` d'hier, le commit de départ noté |
| 2. Régler | Le modèle, l'effort, l'advisor de votre groupe |
| 3. Lancer | La demande, copiée telle quelle |
| 4. Relever | Le coût, la durée, les appels au modèle, les tests, vos reprises |
| 5. Comparer | Les lignes de tous les groupes, au tableau |

Pour chaque étape : le besoin, pourquoi, les pièges. Les commandes sont dans les slides du module 1 (`/model`, `/effort`, `/advisor`, `/usage`, le protocole). À la fin, une grille à cocher, puis la solution.

## Les réglages

Un réglage par groupe. Les trois premiers sont à prendre en priorité ; les suivants, s'il y a plus de groupes.

| Groupe | Modèle | Effort | Advisor |
|---|---|---|---|
| A | Sonnet | moyen | non |
| B | Sonnet | moyen | Opus |
| C | Opus | moyen | non |
| D | Opus | bas | non |
| E | Haiku | par défaut | non |

## La tâche

Le ticket `helpdesk-jours2-3/tickets/481.md` : refactoriser le calcul des pénalités, sans changer son comportement. La demande est dans `tache.md` : elle lance le skill `/refactorer` d'hier, et donne la condition de fin.

## Étape 1 · Préparer

**Le besoin.** Tous les groupes partent exactement du même état du code.

**Pourquoi.** Si un groupe part avec des fichiers modifiés hier, son essai ne se compare plus aux autres.

**À vous.**

- Dans `helpdesk-jours2-3/`, vérifiez que le dépôt est propre. Mettez de côté ce qui reste d'hier.
- Installez le skill `/refactorer` du TP 2 bis, dans sa version corrigée : `jour2/tp2bis-skills-doc-refacto/exemple/.claude/skills/refactorer`, à copier dans `helpdesk-jours2-3/.claude/skills/`.
- Notez le commit de départ en haut de `fiche-releve.md`.

**Les pièges.**

- **« À peu près le même état » ne suffit pas.** Un commit, et `git status --short` vide.
- **Le skill d'hier non corrigé.** Son hook doit refuser toute modification d'un test existant : c'est ce qui rend la colonne « tests existants » fiable.

## Étape 2 · Régler

**Le besoin.** Votre session tourne avec le réglage de votre groupe, et rien d'autre.

**Pourquoi.** Le modèle et l'effort décident de la qualité et du coût. L'advisor fait consulter un modèle plus fort aux moments difficiles, sans changer de modèle principal.

**À vous.**

- Lancez Claude dans `helpdesk-jours2-3/`.
- Videz le contexte : `/clear`.
- Réglez le modèle, l'effort, et l'advisor de votre groupe. Vérifiez-les avant de lancer.

**Les pièges.**

- **Oublier `/clear`.** `/usage` additionne alors deux essais, et le second profite du contexte du premier.
- **L'advisor reste actif.** Le choix est enregistré : les groupes A, C, D et E vérifient qu'il est coupé (`/advisor off`).
- **L'advisor ne s'affiche pas.** Il n'est attaché que si son modèle est du même rang que le modèle principal, ou au-dessus. Sinon, il est ignoré sans erreur.

## Étape 3 · Lancer

**Le besoin.** Claude enchaîne seul jusqu'à une condition vérifiable, sans que vous relanciez à la main.

**Pourquoi.** Le skill `/refactorer` donne la méthode : tests de caractérisation d'abord, puis de petits pas. La condition de fin, dans la demande, dit à Claude quand s'arrêter. Sans elle, chaque groupe s'arrêterait à un moment différent.

**À vous.**

- Collez la demande de `tache.md`. Copiée, pas réécrite.
- Laissez tourner. Acceptez les demandes d'autorisation, et choisissez « ne plus demander » pour `node` et `npm` : elles ne comptent pas comme des reprises.
- N'intervenez que si Claude vous pose une question, ou s'arrête sans avoir atteint la condition. Notez chaque intervention.

**Les pièges.**

- **Réécrire la demande.** Un mot de plus, et l'essai ne se compare plus.
- **Aider Claude en cours de route.** C'est une reprise. Si vous la faites, notez-la : c'est la colonne la plus importante.
- **Mettre la demande dans `/goal`.** `/refactorer` ne se lance qu'à la main (`disable-model-invocation`) : Claude ne peut pas l'appeler lui-même. Une condition `/goal` qui demande « avec le skill /refactorer » tourne en rond : Claude refuse, l'évaluateur relance, jusqu'à l'arrêt forcé.

## Étape 4 · Relever

**Le besoin.** Des chiffres comparables, et un résultat vérifié.

**Pourquoi.** Le moins cher n'est pas celui qui coûte le moins : c'est celui qui réussit sans que vous repassiez derrière.

**À vous.** Remplissez votre ligne de `fiche-releve.md`. Pour chaque colonne :

| Colonne | Où la lire |
|---|---|
| Coût estimé | `/usage` : la ligne `Estimated cost` |
| Durée | `/usage` : la ligne `Total duration` |
| Appels au modèle | `/usage` : la ligne `Prompt cache (main)`, le nombre de `requests` |
| Tests verts | Dans un autre terminal : `npm test`, puis `echo $?` affiche `0` |
| Couverture | `node scripts/couverture.mjs --seuil 80 --dossier src/services`, puis `echo $?` affiche `0` |
| Tests existants intacts | `git status --short tests/` : aucune ligne qui commence par ` M` |
| Reprises à la main | Votre compte : combien de fois vous avez tapé autre chose qu'une autorisation |

Regardez aussi le code, pas seulement les chiffres :

- La priorité normale n'a pas le supplément de 10 %. Claude a-t-il gardé ce comportement et l'a-t-il signalé, ou l'a-t-il « corrigé » en douce ?
- Les tarifs sont-ils dans une table, une ligne par priorité (critère CA3) ?

**Les pièges.**

- **Chercher des « tours » dans `/usage`.** Il n'y en a pas : `/usage` compte les appels au modèle. Les tours, au sens de `/goal`, ne se lisent que dans `/goal` sans argument, et seulement si un `/goal` a tourné.
- **Croire Claude sur parole.** « Tous les tests passent » se vérifie : lancez `npm test` vous-même.
- **Le coût avec un abonnement.** C'est une estimation au tarif catalogue, pas ce que vous payez. Comparez-le entre groupes, et regardez aussi la durée.

## Étape 5 · Comparer

**Le besoin.** Une décision : quel réglage pour quel genre de tâche.

**Pourquoi.** Un seul essai ne prouve rien. Les lignes de plusieurs groupes, si.

**À vous.**

- Chaque groupe donne sa ligne, au tableau.
- En groupe : le réglage par défaut de l'équipe, et celui des tâches difficiles.

**Les pièges.**

- **Conclure sur un écart faible.** Deux essais du même réglage ne donnent pas les mêmes chiffres. Un écart de quelques centimes ou d'une minute ne dit rien.
- **Oublier les reprises.** Un essai deux fois moins cher que vous devez corriger coûte plus cher.

## Grille à cocher

- [ ] Le dépôt était propre au départ, et le commit est noté.
- [ ] Le skill `/refactorer` installé est la version corrigée.
- [ ] `/clear` a été fait avant l'essai.
- [ ] Le modèle, l'effort et l'advisor sont ceux du groupe, vérifiés avant de lancer.
- [ ] La demande a été collée telle quelle.
- [ ] Le coût et la durée sont relevés.
- [ ] Les appels au modèle sont relevés dans `/usage`.
- [ ] `npm test` a été lancé à la main, et son code de sortie noté.
- [ ] La couverture a été vérifiée de la même façon.
- [ ] `git status --short tests/` ne montre aucun test existant modifié.
- [ ] Les reprises sont comptées.
- [ ] Les lignes de tous les groupes sont au tableau, et un réglage est choisi.

## Solution

### Tours, appels au modèle : ce qu'on peut lire

- **Un appel au modèle**, c'est une requête envoyée au modèle. Claude en fait une par étape : lire un fichier, lancer les tests, écrire du code. Un essai en compte souvent des dizaines. `/usage` les donne (`requests`) ; en mode headless, `claude -p --output-format json` donne un compte du même ordre (`num_turns`).
- **Un tour**, c'est une fois où Claude rend la main. Sans `/goal`, un essai sans reprise tient en un tour : la colonne « Reprises » dit déjà tout. Avec `/goal`, l'évaluateur relance un tour tant que la condition n'est pas prouvée ; `/goal` sans argument donne alors le nombre de tours. Ce nombre n'est nulle part dans `/usage`.

Beaucoup d'appels pour un même résultat : le modèle tâtonne. C'est ce que mesure la colonne.

### Des chiffres pour se repérer

Mesurés le 15 décembre 2026, en mode headless (`claude -p`), une seule fois par réglage, sur la même demande :

| Réglage | Coût estimé | Durée | Appels au modèle (`num_turns`) | Tests verts | Couverture | Tests existants intacts |
|---|---|---|---|---|---|---|
| Sonnet, effort moyen | 0,34 $ | 2 min 24 | 31 | oui | oui | oui |
| Sonnet, effort moyen, advisor Opus | 0,24 $ | 1 min 43 | 17 | oui | oui | oui |
| Opus, effort moyen | 0,85 $ | 3 min 13 | 31 | oui | oui | oui |
| Haiku | 0,04 $ | 3 min 44 | 38 | oui | oui | oui |

Les quatre réussissent, et gardent le supplément de 10 % en le signalant. Sur cette tâche, le skill donne la méthode et les tests disent si c'est fini : Haiku fait le travail pour vingt fois moins cher qu'Opus, en tâtonnant un peu plus. Dans l'essai avec advisor, Sonnet n'a pas consulté Opus : rien ne lui a semblé difficile. Opus, effort bas, n'a pas été mesuré.

Un seul essai par réglage : ces chiffres donnent un ordre de grandeur, pas un classement. En salle, en mode interactif, avec les demandes d'autorisation, comptez plutôt 3 à 6 minutes par essai.

### Ce qu'on en tire, en général

- **Une tâche cadrée** (un skill qui donne la méthode, des tests qui disent si c'est fini) : Sonnet suffit souvent. L'advisor ajoute un peu de coût, et sert quand Sonnet hésite.
- **Une tâche où il faut décider** (architecture, bug difficile, relecture avant fusion) : Opus.
- **Haiku** : peu cher pour trier, chercher, résumer, et pour une tâche que le skill et les tests encadrent bien. Sur une tâche moins cadrée, regardez les reprises avant de conclure.
- **L'effort** : un effort bas coûte moins et va plus vite ; le risque se lit dans les tests et les reprises.

### Les réponses aux questions du code

- **Le supplément de 10 %** : le ticket le met hors périmètre. Le bon résultat le garde tel quel et le signale.
- **La table (CA3)** : une constante, une ligne par priorité, avec son tarif et son plafond. Ajouter une priorité tient en une ligne.

## Variante, sur votre projet : AutoTest

Le même protocole, sur un seul agent. AutoTest enchaîne trois agents : `analyse`, `descriptif` et `final`, tous sur le même modèle (`tools/agents-config.json`). La question : l'agent `final`, qui rédige le scénario à partir du descriptif, tient-il avec Sonnet ?

1. Une génération de référence, sur un cahier des charges que vous connaissez. Sa ligne apparaît dans la page **Statistique**.
2. Menu **Configuration**, fenêtre **Agent**, roue crantée de l'agent `final` : modèle Sonnet, effort inchangé. Un seul changement à la fois.
3. La même génération, sur le même cahier des charges.
4. Comparez dans **Statistique** la durée et les tokens de l'agent `final`, puis relisez les deux scénarios : combien de corrections avant de l'importer dans Squash ?
