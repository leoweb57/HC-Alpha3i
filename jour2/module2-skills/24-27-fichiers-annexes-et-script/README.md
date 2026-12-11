# Slides 24 à 27 · Des fichiers annexes et un script

Module 2 · Structurer. Le skill `/verifier` complet du TP 2 de mardi, avec ses
fichiers annexes et son script de couverture.

```text
.claude/skills/verifier/
├─ SKILL.md            court : les étapes, chargé à chaque /verifier
├─ exemples.md         lu seulement en cas de doute sur une gravité
├─ format-retours.md   lu à l'étape des retours
└─ scripts/
   └─ couverture.mjs   exécuté, jamais lu : seule sa sortie entre dans le contexte
```

## Les trois façons de donner de l'information à Claude

| Où | Quand ça coûte des tokens |
|---|---|
| Dans `SKILL.md` | À chaque lancement du skill. Gardez-le sous 500 lignes |
| Dans un fichier annexe, lié depuis `SKILL.md` | Seulement si Claude l'ouvre |
| Dans un script | Jamais pour le code : seule la sortie compte |

## Le script de couverture (slide 27)

`couverture.mjs` lance les tests avec la couverture, puis rend une ligne par
fichier, au lieu du rapport complet :

```text
ECHEC  src/services/penalite.ts   78 %
OK     src/services/tickets.ts    98 %
Seuil : 80 %. 1 fichier en dessous.
```

| Option | Effet |
|---|---|
| `--seuil 80` | Le pourcentage de lignes couvertes exigé |
| `--dossier src/services` | Ne juge que ce dossier |
| `--modifies [base]` | Ne juge que les fichiers modifiés depuis la base Git (`HEAD` par défaut) |

Code de sortie : 0 tout passe, 1 un fichier sous le seuil, 2 pas de rapport.
C'est un script qui décide, pas le jugement du modèle : le seuil est le même à
chaque fois.

`${CLAUDE_SKILL_DIR}` dans `SKILL.md` désigne le dossier du skill : le script
est trouvé où que le skill soit installé.

## À essayer

Copiez `.claude/skills/verifier/` dans `helpdesk-jours2-3/`, modifiez un
service, puis `/verifier src/services`.

Le même skill se trouve dans `tp2-verifier-complet/exemple/`.
