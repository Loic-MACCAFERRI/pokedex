# Mini Pokédex

Un petit site web en français pour découvrir des Pokémon classés par type. Chaque page présente une sélection de créatures, une illustration, une description et quelques statistiques. Le site propose aussi un thème clair et un thème sombre.

## Ouvrir le site

Le projet est un site statique : il ne nécessite ni installation ni serveur.

1. Ouvre le dossier du projet.
2. Ouvre l’une des pages HTML dans le dossier `pages` avec ton navigateur, par exemple `pages/eau.html`.
3. Utilise le menu en haut de page pour passer d’un type à l’autre.

> Le menu contient également un lien « Accueil » vers `index.html`, mais ce fichier n’est pas présent dans le projet pour le moment. Ouvre directement une page de type pour commencer.

## Types disponibles

Normal, Feu, Eau, Plante, Électrik, Glace, Combat, Poison, Sol, Vol, Psy, Insecte, Roche, Spectre, Dragon, Ténèbres, Acier et Fée.

## Organisation des fichiers

```text
pokedex/
├── README.md
├── style.css          # styles et couleurs des types
├── theme.js           # bascule et mémorisation du thème
├── images/            # illustrations des Pokémon et visuels des types
└── pages/             # une page HTML par type
```

Les pages HTML réutilisent `style.css` et `theme.js`. Les images sont rangées dans `images/` et référencées depuis les pages de type.

## Modifier le contenu

- Pour changer le nom, la description ou les statistiques d’un Pokémon, modifie la carte correspondante dans le fichier HTML du type.
- Pour remplacer une illustration, ajoute l’image dans `images/`, puis mets à jour son chemin dans la balise `<img>` de la page concernée.
- Pour ajuster l’apparence générale ou les couleurs, modifie `style.css`.
- Le bouton de thème et la préférence enregistrée dans le navigateur sont gérés par `theme.js`.

## Technologies

- HTML
- CSS
- JavaScript

Aucune dépendance ni étape de compilation n’est nécessaire. Le chargement de la police Gabarito depuis Google Fonts nécessite une connexion Internet ; une police de remplacement est prévue si elle n’est pas disponible.

## English

# Mini Pokédex

A small French-language website for exploring Pokémon by type. Each page features a selection of Pokémon, an image, a description, and a few stats. The site also supports light and dark themes.

### Opening the site

This is a static website, so no installation or server is required.

1. Open the project folder.
2. Open any HTML page in the `pages` folder in your browser, for example `pages/eau.html`.
3. Use the menu at the top of the page to browse the different types.

> The menu also includes an “Accueil” link to `index.html`, but that file is not currently included in the project. Open a type page directly to get started.

### Available types

Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Dark, Steel, and Fairy.

### Project structure

```text
pokedex/
├── README.md
├── style.css          # styles and type colors
├── theme.js           # theme toggle and saved preference
├── images/            # Pokémon illustrations and type artwork
└── pages/             # one HTML page per type
```

The HTML pages share `style.css` and `theme.js`. Images are stored in `images/` and referenced by the type pages.

### Editing the content

- To change a Pokémon’s name, description, or stats, edit its card in the relevant type page.
- To replace an image, add the new file to `images/`, then update the `<img>` path on the relevant page.
- To change the general appearance or type colors, edit `style.css`.
- The theme button and the preference saved in the browser are managed by `theme.js`.

### Technologies

- HTML
- CSS
- JavaScript

No dependencies or build steps are required. The Gabarito font is loaded from Google Fonts and needs an internet connection; a fallback font is provided.
