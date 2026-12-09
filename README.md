# 🔐 Générateur de mots de passe

## Description
Petite application web qui crée des mots de passe aléatoires selon les critères choisis par l'utilisateur.
Réalisée avec HTML, CSS et JavaScript pur (sans framework), sur une seule page `index.html`.

## Fonctionnalités principales
- Choix de la longueur (4 à 32 caractères) avec un curseur
- Choix des types de caractères : majuscules, minuscules, chiffres, symboles
- Génération aléatoire avec `Math.random()`
- Bouton pour copier le mot de passe dans le presse-papiers
- Indicateur de force (Faible / Moyen / Fort) avec barre colorée
- Animations CSS (apparition de la carte, boutons, mot de passe, message « Copié ! »)
- Interface responsive (ordinateur et téléphone)

## Lien GitHub Pages
👉 https://smaouiyoussef.github.io/smaoui_youssef_generateurmotdepasse_projet5/

## Nouveautés explorées
- L'API `navigator.clipboard` pour copier du texte
- Les animations CSS avec `@keyframes` et `transition`
- L'événement `input` sur un curseur (`range`) pour une mise à jour en temps réel

## Difficultés rencontrées
- Relancer une animation CSS à chaque nouveau mot de passe
- Gérer le cas où aucune case n'est cochée

## Solutions apportées
- Retirer la classe, forcer le navigateur à recalculer (`offsetWidth`), puis remettre la classe
- Vérifier si la liste de caractères est vide et afficher un message d'avertissement
- Recherche sur MDN Web Docs et tests dans le navigateur
