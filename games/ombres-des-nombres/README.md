# Les ombres des nombres

Ouvrir index.html directement ou lancer `python3 -m http.server 8000` à la racine du dépôt puis ouvrir /games/ombres-des-nombres/. Le jeu fonctionne seul, sans requête réseau. Le lien Arcade remonte à la racine du site.

Réglages permet de choisir le maximum (2 à 10), les carrés ou les ombres et le clavier ou les choix. Seules ces préférences sont conservées localement. Réinitialiser puis Appliquer restaure 5, Carrés et Choix. Faire un nombre utilise toujours deux sélections.

## Vérification manuelle

- Aux deux niveaux, comparer les dix formes. Sept occupe trois rangées et la case gauche suivante.
- Avec 7 pour cible, trouver les six paires ordonnées, répéter une paire et vérifier le compteur. Avec 6, essayer deux fois 3 + 3.
- Tester 10 au clavier, une correction, Aide et Revoir. Terminer dix défis avec le maximum 2. Contrôler le bilan et Rejouer.
- Recharger avec et sans stockage. Vérifier les deux langues du portail, le retour et le tactile à 360 px.

## Publication

Pousser le commit sur main. Après le déploiement GitHub Pages, vérifier le portail et /arcade-jeux/games/ombres-des-nombres/ en navigation privée. Pour revenir en arrière, utiliser `git revert SHA` avec le commit du jeu puis pousser main et contrôler le nouveau déploiement.
