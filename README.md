Souk L’ghzal

Boutique de démonstration consacrée à l’artisanat marocain. La cliente parcourt les produits, enregistre ses favoris et simule une commande avec paiement à la livraison. L’espace de gestion permet de modifier le catalogue et de suivre les commandes sur le même navigateur.

Projet de synthèse de Hind Chachoua
ISTA NTIC SM — Développement Web Full-Stack, groupe NTIC2-FS201

Version à utiliser

La branche feature/devops contient les fichiers Jenkins, Docker et SonarQube de la démonstration. Le code présenté dans la vidéo correspond à la révision 0246693.

Cette version exécute uniquement le front-end React. La connexion et le paiement sont simulés. Les routes de gestion sont accessibles sans autorisation serveur. Utiliser uniquement des données fictives. Laravel, MySQL, les migrations, les comptes sécurisés et la documentation OpenAPI font partie de la cible de conception.

Démarrage rapide

Prérequis pour lancer le site : Node.js 24 et npm 11, ou un environnement compatible. Git est utile pour cloner le dépôt. Docker, Jenkins et SonarQube sont facultatifs pour essayer le site.

Depuis un terminal, récupérer la branche de démonstration :

git clone --branch feature/devops --single-branch https://github.com/hindchachoua/souk-lghzal.git
cd souk-lghzal

Si vous utilisez le ZIP, décompressez-le puis ouvrez un terminal dans le dossier contenant package.json. Lancez les commandes suivantes :

npm ci --legacy-peer-deps
npm start

Ouvrir localhost:3000. Sous PowerShell, utiliser npm.cmd si le système empêche l’exécution de npm.ps1. Aucun fichier .env, compte préconfiguré ou serveur de données n’est requis pour la démonstration.

Vérification fonctionnelle

Depuis l’accueil, choisir Céramique. Deux articles apparaissent. Ajouter le premier aux favoris et vérifier sa présence dans la page Favoris.

Ouvrir le cabas en doum à 250 DH. Ajouter au panier puis cliquer sur +. Avec un panier initialement vide, le total passe à 500 DH.

Choisir Passer la commande, renseigner un nom fictif, un numéro de test comme 0612345678, une ville et une adresse. Après confirmation, vérifier l’historique et le panier vide.

Sur Connexion, saisir par exemple demo@example.test et demo-local. Le formulaire vérifie seulement que les deux champs sont remplis. Ne jamais utiliser un vrai mot de passe.

Consulter le tableau de bord et la gestion des produits.

Le navigateur conserve les entrées souk.products, souk.favorites, souk.cart et souk.orders dans localStorage. Pour repartir de zéro, utiliser une nouvelle session privée ou supprimer uniquement ces clés puis actualiser la page. Les adresses de développement et de déploiement ont des stockages distincts.

Tests et compilation

npm test -- --watchAll=false --runInBand --coverage
npm run build

Les deux tests de src/App.test.js vérifient le filtrage et les favoris, puis la commande simulée et la remise à zéro du panier. Jest produit coverage/lcov.info. La compilation génère le dossier build/.

Déploiement local avec Docker Compose

Installer Docker avec Compose v2 et démarrer le moteur. Exécuter les commandes depuis la racine. Le Dockerfile copie les fichiers compilés. Il faut donc reconstruire React avant l’image après chaque modification du code.

npm run build
docker compose up -d --build
docker compose ps

Ouvrir 127.0.0.1:8081. Le service frontend utilise Nginx et publie son port 80 sur la boucle locale. Pour arrêter la démonstration :

docker compose down

Analyse et intégration continue

SonarQube — créer le projet Souk-L-ghzal-front sur localhost:9000. Donner au jeton la permission d’analyse. La configuration sonar-project.properties sépare sources et tests et importe le fichier LCOV.

Jenkins — sur un agent Windows disposant de Git, Node.js, npm, Docker et Compose, enregistrer le jeton avec le type Secret text et l’identifiant sonar-token. Ne pas inscrire la valeur du jeton dans les fichiers ou les captures.

Pipeline — dans Jenkins local, sélectionner Pipeline script from SCM, Git, le dépôt du projet, la branche */feature/devops et le chemin Jenkinsfile. Le serveur SonarQube doit être accessible depuis l’agent à http://127.0.0.1:9000. Adapter cette adresse si les services sont séparés.

Exécution — lancer Build Now. Le pipeline récupère le code, contrôle les outils, installe les dépendances, compile React, lance Jest puis attend le Quality Gate. Il construit ensuite l’image, démarre le conteneur et contrôle la réponse HTTP. Le webhook GitHub reste facultatif.

Pour lancer le scanner hors Jenkins après les tests, fournir SONAR_HOST_URL et SONAR_TOKEN au processus via l’environnement local, puis exécuter :

npx --yes @sonar/scan -Dsonar.qualitygate.wait=true -Dsonar.qualitygate.timeout=300

Repères dans le code

Fichier ou dossier

Responsabilité

src/App.js

Navigation par fragment URL, stockage local, panier et commandes

src/assets/products.js

Catalogue initial et catégories

src/landingPage/, src/productDetail/

Recherche, tri, filtres et fiche produit

src/authentication/, src/i18n.js

Formulaires et langues

src/panier/, src/checkout/, src/profile/

Achat simulé et historique

src/dashboardAdmin/, src/manageP/

Suivi et gestion locale

src/App.test.js

Tests des parcours React

Dockerfile, nginx.conf, docker-compose.yaml

Image et serveur web

Jenkinsfile, sonar-project.properties

Automatisation et contrôle qualité

Dépannage

Tests introuvables sur Jenkins — vérifier la branche et utiliser le motif --testMatch du Jenkinsfile.

Erreur de copie de build/ — exécuter npm run build depuis la racine avant Docker Compose.

Projet SonarQube non autorisé — vérifier la casse de la clé du projet et les droits du jeton.

Port 8081 indisponible — vérifier si un autre service utilise le port. En cas de modification, mettre aussi à jour la vérification
