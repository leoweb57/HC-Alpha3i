# Le contrôle d'un portage : ancien contre nouveau

Quand on réécrit du code ancien, la spec a souvent dérivé du code. L'ancien comportement est alors la seule référence.

1. **Lundi, on fige.** Pour chaque cas, on enregistre l'entrée et la sortie de l'ancien code dans `cas.json`. L'ancien code ne tournera plus ensuite : on rejoue des fichiers.
2. **Mercredi, on compare.** `comparer.mjs` passe chaque entrée au nouveau module et compare la sortie à la référence. Au premier écart, il affiche le cas, l'attendu, l'obtenu, et sort en erreur.

```bash
node comparer.mjs cas.json ./nouveau-module.mjs
```

« `comparer.mjs` sort en 0 » devient le contrôle du pipeline, et la condition de fin de `/goal`.

`cas.json` et `nouveau-module.mjs` sont un exemple jouet : un calcul de remise. Remplacez-les par vos cas et par l'appel de votre nouveau module (une fonction importée, ou une requête HTTP vers le service réécrit).
