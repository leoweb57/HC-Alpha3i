# Jour 2 · TP 1 · Écrire un bon prompt (30 min)

## Ce que vous allez faire

Trois exercices de 10 minutes, sur HelpDesk (`helpdesk-jours2-3/`).

| Exercice | Ce que vous faites | Ce que vous repérez |
|---|---|---|
| 1. Réécrire un prompt | Vous améliorez un mauvais prompt, puis vous cochez la grille | Ce que chaque règle du module change dans la réponse |
| 2. Le plugin Karpathy | Vous l'installez, puis vous comparez avec et sans | Comment activer et désactiver un plugin |
| 3. Un style ASD-STE100 | Vous écrivez un style de réponse, puis vous l'activez | Ce que la norme change dans les réponses |

Ouvrez Claude dans HelpDesk :

```bash
cd helpdesk-jours2-3
claude
```

## Exercice 1 · Réécrire un prompt (10 min)

### Le besoin

Un commercial prépare le renouvellement d'un contrat premium. Il veut savoir ce que coûte un retard au client, sans lire le code. Le calcul est dans `src/services/penalite.ts`.

### Le prompt de départ

Collez-le tel quel :

```text
EXPLIQUE-MOI LES PÉNALITÉS !!! Peux-tu essayer de faire quelque chose de complet ? Pense à tout.
```

Gardez la réponse : copiez-la dans un fichier, `reponse-1.md` par exemple.

### Réécrivez-le

Écrivez votre prompt dans un fichier. Visez une réponse que le commercial peut lire telle quelle. Puis `/clear`, et lancez-le.

Recommencez tant que la réponse ne vous convient pas.

### Cochez la grille

Une fois la réponse satisfaisante, vérifiez votre prompt :

- [ ] **Le pourquoi** : à quoi sert la réponse, et pour qui.
- [ ] **La tâche** : un verbe d'action, un seul objet.
- [ ] **La matière** : jointe (`@src/services/penalite.ts`), entre balises.
- [ ] **Le périmètre** : ce qu'il ne doit pas faire, ce qu'il ne doit pas inventer.
- [ ] **Le format** : ce que vous voulez recevoir, dans quel ordre.
- [ ] **La fin** : quand la réponse est terminée.
- [ ] **Des consignes directes** : « Explique », pas « Peux-tu essayer de ».
- [ ] **Une raison pour chaque règle** : pourquoi il ne doit pas modifier, pourquoi ce format.
- [ ] **Pas de majuscules ni de « !!! »**.

Une case vide : ajoutez-la, relancez, comparez.

Une version possible : `exemple/prompt-reecrit.md`.

**Sur votre projet** : prenez à la place une demande que vous faites vraiment à Claude, avec sa matière. Un exemple : [`alpha3i/jour2/module1-tp1-prompts/analyse-ecarts.md`](../../alpha3i/jour2/module1-tp1-prompts/analyse-ecarts.md). Gardez votre prompt : au TP 2, il devient un skill.

## Exercice 2 · Le plugin Karpathy (10 min)

Le plugin [`andrej-karpathy-skills`](https://github.com/forrestchang/andrej-karpathy-skills) contient un skill : les quatre principes de la slide 15.

### Installer

Dans Claude :

```text
/plugin marketplace add forrestchang/andrej-karpathy-skills
/plugin install andrej-karpathy-skills@karpathy-skills
```

**Vous devez voir** : `/andrej-karpathy-skills:karpathy-guidelines` quand vous tapez `/`.

### Comparer, sans puis avec

Session 1, `/clear`, puis :

```text
Améliore la gestion des erreurs de l'API.
```

Notez ce qu'il fait. Puis, depuis un autre terminal, dans `helpdesk-jours2-3/` :

```bash
git diff --stat
git restore .
git status --short
```

Supprimez les nouveaux fichiers que `git status` affiche en `??`.

Session 2, `/clear`, puis la même demande, précédée du skill :

```text
/andrej-karpathy-skills:karpathy-guidelines Améliore la gestion des erreurs de l'API.
```

Comparez les deux sessions : les hypothèses qu'il énonce, les questions qu'il pose, le nombre de fichiers et de lignes touchés.

Annulez à nouveau ses changements (mêmes commandes).

### Désactiver, réactiver

Dans Claude, `/plugin`, onglet **Installed** : **Espace** active ou désactive le plugin. Ou, depuis le terminal :

```bash
claude plugin disable andrej-karpathy-skills@karpathy-skills
claude plugin enable andrej-karpathy-skills@karpathy-skills
```

**Vous devez voir** : plugin désactivé, la commande `/andrej-karpathy-skills:karpathy-guidelines` disparaît.

## Exercice 3 · Un style ASD-STE100 (10 min)

Karpathy propose de demander au modèle de répondre en ASD-STE100. Un style de réponse le fait à chaque réponse.

### Écrire le style

Créez `.claude/output-styles/asd-ste100.md`, ou demandez à Claude de l'écrire :

```text
Écris un style de réponse dans .claude/output-styles/asd-ste100.md.
Il applique au français les règles de rédaction de l'ASD-STE100 : une information par phrase,
20 mots au plus par phrase de procédure, l'impératif, un mot pour un sens, des étapes numérotées.
Garde les consignes de développement de Claude Code : keep-coding-instructions: true.
```

Relisez le fichier. Une version possible : `exemple/asd-ste100.md`.

### L'activer

Claude lit les styles au démarrage : quittez (`/exit`), relancez `claude`, puis :

```text
/output-style asd-ste100
```

### Comparer

Posez la même question avec le style, puis avec le style par défaut (`/output-style default`) :

```text
Explique comment sont calculées les pénalités de retard.
```

**Vous devez voir** : avec le style, des étapes numérotées à l'impératif, des phrases courtes, pas de « il semblerait ».

Revenez au style par défaut à la fin : `/output-style default`.

## C'est réussi quand

- Votre prompt coche toutes les cases de la grille, et la réponse sert au commercial telle quelle.
- Vous savez installer, activer et désactiver un plugin.
- Votre style ASD-STE100 change la forme des réponses.

## Bon à savoir

- **Le plugin Karpathy change peu de choses sur HelpDesk.** Son `CLAUDE.md` et ses `GUIDELINES.md` demandent déjà la même discipline. Lors de l'essai du 14 décembre : 4 fichiers touchés dans les deux cas, 40 lignes avec le skill contre 58 sans. La différence est plus nette sur un projet sans consignes.
- **Le skill ne se charge pas toujours seul.** Claude le charge quand sa description correspond à la tâche. Pour la comparaison, appelez-le explicitement.
- **Le style ne remplace pas le prompt.** Il fixe la forme de toutes les réponses ; le prompt fixe ce que vous demandez.
