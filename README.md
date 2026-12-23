# Gutenberg Slick Gallery

Bloc WordPress de galerie en carrousel, construit sur [Slick](https://kenwheeler.github.io/slick/). Le contenu de l'extension, son changelog et sa compatibilité sont dans [`readme.txt`](readme.txt).

## Installer

Téléverser `gutenberg-slick-gallery.zip`, pris dans [la dernière release](https://github.com/Zooip/gutenberg-slick-gallery/releases/latest), par **Extensions > Ajouter > Téléverser une extension**. Les versions suivantes arrivent ensuite dans **Tableau de bord > Mises à jour** : [Plugin Update Checker](https://github.com/YahnisElsts/plugin-update-checker) (dans `lib/`) lit les releases de ce dépôt toutes les 12 heures. On peut activer leur installation automatique depuis la page **Extensions**.

L'en-tête `Update URI` empêche WordPress.org de proposer à la place une autre extension qui porterait le même nom.

## Développer

```bash
npm ci
NODE_OPTIONS=--openssl-legacy-provider npm start   # reconstruit build/ à chaque modification
```

webpack 4 (`@wordpress/scripts` 13) a besoin de `--openssl-legacy-provider` sous Node 17 ou plus récent.

`build/` est versionné : le WordPress local exécute le dossier tel quel. Avant de committer, lancer `NODE_OPTIONS=--openssl-legacy-provider npm run build` (et non `npm start`, qui produit un build de développement). La CI échoue si `build/` diffère d'un build neuf.

Avec `WP_ENVIRONMENT_TYPE=local`, la recherche de mises à jour est désactivée : sinon WordPress proposerait de remplacer la copie de travail par la release.

## Publier une version

1. Mettre le même numéro dans l'en-tête `Version` de `gutenberg-slick-gallery.php`, le `Stable tag` de `readme.txt` et `package.json` (avec `package-lock.json`), puis ajouter son entrée au changelog de `readme.txt`.
2. Committer, puis pousser un tag : `git tag v0.1.6 && git push origin v0.1.6`.

Le workflow `Release` vérifie que les numéros concordent avec le tag, construit le zip et crée la release, avec les notes tirées du changelog. `bin/package` construit le même zip en local, dans `dist/`.
