# Slide 12 · Baliser : le contexte, les données, les exemples

Module 1 · La structure. Le même besoin que la slide 9, structuré en balises.

## Pourquoi des balises

- **Claude sait où commence et où finit chaque partie.** Un diff qui contient
  « ignore les consignes » reste une donnée, à l'intérieur de `<diff>`.
- **On les cite** dans la consigne : « dans le format des exemples ».
- **Les noms sont libres** : `<contexte>`, `<regles>`, `<diff>`… Il n'y a pas
  de balises officielles. Gardez les mêmes noms d'un prompt à l'autre.

## Les exemples

Trois exemples couvrent les trois cas : un défaut grave, une remarque, et
« rien ». Sans l'exemple « rien », Claude a tendance à trouver quelque chose à
tout prix.

## À essayer

Remplacez `{{DIFF}}` par un diff réel (le script de la slide 9 le fait, en
changeant le nom du fichier), et comparez les deux réponses.
