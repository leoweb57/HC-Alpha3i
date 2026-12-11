Crée une équipe de trois coéquipiers pour relire la branche courante
(git diff main...HEAD) :

- un coéquipier « sécurité » : injections, contrôle d'accès, secrets dans le code ;
- un coéquipier « performances » : requêtes en boucle, chargements inutiles ;
- un coéquipier « tests » : chaque comportement modifié a-t-il son test ?

Chacun écrit ses constats dans docs/revue/<son-nom>.md, au format
fichier:ligne · gravité · constat. Ils se signalent entre eux ce qui touche
le domaine d'un autre. Quand les trois ont fini, fais une synthèse dans
docs/revue/synthese.md, les constats les plus graves d'abord, sans doublon.
Personne ne modifie le code.
