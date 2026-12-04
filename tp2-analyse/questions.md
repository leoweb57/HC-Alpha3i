# Cinq questions, du large au précis

À poser en mode plan, dans l'ordre. Demandez toujours les fichiers et les lignes.

1. **La carte.** Décris l'architecture de ce projet : couches, dossiers, points d'entrée.
2. **Le trajet.** Suis une requête `GET /tickets`, de la route jusqu'à la base. Cite chaque fichier traversé.
3. **Les règles.** Où sont les règles métier ? Cite les fichiers et les lignes.
4. **Les risques.** Qu'est-ce qui est fragile, ou pas testé ? Ne te fie pas au taux de couverture : dis ce que les tests vérifient vraiment.
5. **L'impact.** Si je change les délais de `DELAIS_HEURES`, qu'est-ce qui casse ? Appelants, tables, écrans.

## Pour le document

Écris `docs/ARCHITECTURE.md` à partir du code, pas de `docs/API.md`. Sections : les couches (avec un schéma Mermaid), le modèle de données, les endpoints, les zones à risque. Une page au plus.
