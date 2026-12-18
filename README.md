# Livrable 2 : transformations matricielles en 2D

## Utilisation

Ouvrir `index.html` dans un navigateur.

1. Saisir au moins 3 sommets, un par ligne, au format `x y` (exemple : `2 1` ou `1,5 -3`).
2. Choisir une transformation, entrer ses paramètres, puis cliquer sur **Appliquer**.
3. Répéter pour composer plusieurs transformations.
4. **Réinitialiser** revient au polygone original.

## Organisation

| Fichier | Rôle |
|---|---|
| `js/matrices.js` | Matrices de transformation et produits matriciels |
| `js/repere.js` | Dessin du repère et des polygones |
| `js/app.js` | Interface et historique |

## Matrices

Un point (x, y) devient le vecteur-colonne (x, y, 1) en coordonnées homogènes, et P' = M × P.

| Transformation | Ligne 1 | Ligne 2 | Ligne 3 | Résultat |
|---|---|---|---|---|
| Échelle horizontale k | k 0 0 | 0 1 0 | 0 0 1 | (kx, y) |
| Échelle verticale k | 1 0 0 | 0 k 0 | 0 0 1 | (x, ky) |
| Translation (a, b) | 1 0 a | 0 1 b | 0 0 1 | (x + a, y + b) |
| Symétrie axe des abscisses | 1 0 0 | 0 −1 0 | 0 0 1 | (x, −y) |
| Symétrie axe des ordonnées | −1 0 0 | 0 1 0 | 0 0 1 | (−x, y) |
| Rotation 90° | 0 −1 0 | 1 0 0 | 0 0 1 | (−y, x) |
| Rotation 180° | −1 0 0 | 0 −1 0 | 0 0 1 | (−x, −y) |
| Rotation 270° | 0 1 0 | −1 0 0 | 0 0 1 | (y, −x) |
| Homothétie k | k 0 0 | 0 k 0 | 0 0 1 | (kx, ky) |

## Composition

Appliquer T1 puis T2 revient à calculer M = T2 × T1 : la matrice de droite agit en premier.

## Exemples intégrés

| Bouton | Transformations | Image du premier sommet |
|---|---|---|
| Triangle | échelle horizontale 2, rotation 90°, symétrie axe des abscisses | (2, 1) → (−1, −4) |
| Quadrilatère | homothétie 0,5, symétrie axe des ordonnées | (1, 1) → (−0,5, 0,5) |
| Rotation puis translation | rotation 90°, translation (3, −2) | (2, 1) → (2, 0) |
