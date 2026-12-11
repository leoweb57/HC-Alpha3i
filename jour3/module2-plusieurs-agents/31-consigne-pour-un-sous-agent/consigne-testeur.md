Tâche      : écrire les tests de src/services/priorite.ts.
Contexte   : la spec est dans docs/pipeline/482/SPEC.md. Lis-la en entier
             avant d'écrire. Les conventions de test sont dans
             .claude/rules/tests.md.
Périmètre  : tests/ seulement. Ne modifie pas src/. Si un test échoue à
             cause du code, ne corrige pas le code : note-le.
Fini quand : npm test sort en 0 et
             node scripts/couverture.mjs --seuil 80 --dossier src/services
             ne sort aucune ligne ECHEC.
Rends      : le chemin de docs/pipeline/482/rapport-tests.md, cinq lignes au
             plus de résumé, et ce que tu n'as pas pu tester (avec la raison).
