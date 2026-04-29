# 🚪 ProjetIsekai

Ce projet veut et se doit de plonger les utilisateurs qui s'inscrivent ou se connecte dans un monde animé que l'on appelle : un Isekai ! (qui plus tard pourrait être continue en un jeu...)
Ce projet contient un frontend qui est projet Vue 3 (+ Vite) en cours de développement (construit à partir d'une traduction et refactorisation d'un projet personnel HTML/CSS/JS original effectué par mes soins pendant ma licenceinformatique). Et aussi ce projet contient un backend en NodeJS (+ Express) qui est lui aussi en cours de développement...

## 📖 Description

**ProjetIsekai** est une site web immersive permettant aux utilisateurs de :
- Découvrir l'univers de l'Isekai via une page d'accueil
- S'inscrire en créer leur propre personnage (nom, classe, arme, etc.)
- Se connecter à son compte créé profil
- Arrivé sur la page de son profil
- Explorer des pages supplémentaires et plus tard, interagir avec un backend
- Voir plus à l'avenir...

L'univers propose 9 classes jouables (Guerrier, Tank, Archer, Mage, Voleur, Invocateur, Soigneur, Nain, Fermier), chacune avec ses propres armes disponibles.

## 🛠️ Stack Technologique

- **Framework** : Vue 3 (Composition API)
- **Build Tool** : Vite
- **Routage** : Vue Router 5
- **Gestion des métadonnées** : @vueuse/head
- **Node** : ^20.19.0 || >=22.12.0
- **npm** : 11.12.1
- **Backend depencies**: Express, nodemon, dotenv, mysql2, jsonwebtoken, bcrypt
- **BDD** : MySQL

## 📁 Architecture du Projet Isekai (Frontend + Backend)

```
ProjetIsekai/
├── backend/                                # Dossier BACKEND
│   ├── src/
│   │   ├── config/                         
│   │   │   └── db.js                       # Fichier JS de configuration de la BDD
│   │   ├── controllers/
│   │   │   ├── profileControllers.js        # Controller des routes Profile
│   │   │   └── userControllers.js           # Controller des routes User
│   │   ├── middleware/
│   │   │   └── auth.js                     # Fichier JS qui s'occupe de l'authentification JWT de l'utilisateur
│   │   ├── routes/
│   │   │   ├── profileRoutes.js            # Définition des routes Profile
│   │   │   └── userRoutes.js               # Définition des routes User
│   │   ├── services/
│   │   │   ├── profileServices.js          # Service des routes Profile
│   │   │   └── userServices.js             # Service des routes User
│   │   └── app.js                          # Fichier JS (l'app du backend)
│   ├── .env                                # Variable d'environnement du projet (BDD + PORT + ...) (pas dans ce git...)
│   ├── package-lock.json                   # fichier de package(lock) (NodeJS/npm)
│   ├── package.json                        # fichier de package (NodeJS/npm)
│   └── server.js                           # Serveur JS du backend (Port + appelle de l'app.js + ...)
├── frontend/                               # Dossier FRONTEND (UI)                  
│   ├── public/
│   │   ├── icones/...                      # Icones du site
│   │   └── images/...                      # Images du site
│   ├── src/
│   │   ├── assets/
│   │   │   └── main.css                    # Styles globaux
│   │   ├── components/
│   │   │   ├── BaseModal.vue               # Composant modal réutilisable (styles partagés)
│   │   │   ├── DefaultHeader.vue           # Header réutilisable avec props/slots
│   │   │   ├── DefaultFooter.vue           # Footer réutilisable avec prop showHomeButton
│   │   │   ├── MainAcceuil.vue             # Contenu principal accueil
│   │   │   ├── MainConnexion.vue           # Contenu principal de connexion
│   │   │   ├── MainInscription.vue         # Formulaire d'inscription (utilise useInscription)
│   │   │   ├── MainProfile.vue             # Affichage du profil utilisateur
│   │   │   ├── ModalAccueil.vue            # Modale d'accueil (utilise BaseModal)
│   │   │   └── ModalInscription.vue        # Modale de confirmation d'inscription (utilise BaseModal)
│   │   ├── composables/
│   │   │   ├── useConnexion.js             # Logique réutilisable du formulaire de connexion
│   │   │   └── useInscription.js           # Logique réutilisable du formulaire d'inscription
│   │   ├── constants/
│   │   │   └── isekaiGame.js               # Données du jeu (classes, armes, emojis)
│   │   ├── router/
│   │   │   └── index.js                    # Configuration du routeur
│   │   ├── utils/
│   │   │   └── helpers.js                  # Fonctions utilitaires (formatage, etc.)
│   │   ├── views/
│   │   │   ├── Accueil.vue                 # Page d'accueil
│   │   │   ├── Inscription.vue             # Page d'inscription
│   │   │   ├── Profile.vue                 # Page de profil utilisateur
│   │   │   ├── Connexion.vue               # Page de connextion
│   │   │   └── About.vue                   # Page à propos (en développement)
│   │   ├── App.vue                         # Composant racine                             
│   │   └── main.js                         # Point d'entrée de l'application
│   ├── jsconfig.json                       # fichier js de configuration (VueJS)
│   ├── package-lock.json                   # fichier de package-lock (VueJS)
│   ├── package.json                        # fichier de package (VueJS)
│   ├── vite.config.js                      # fichier vite de VueJS
|   └── index.html                          # fichier d'entré HTML de VueJS
├── .gitignore                              # La liste des fichiers ignoré par Git
├── LICENSE                                 # Fichier de LICENSE (MIT)
└── README.md                               # README.md du projet (ce fichier...)
```

## 🎯 Améliorations Appliquées

### Refactorisation Récente
- ✅ **Header réutilisable** : `DefaultHeader` avec props/slots pour personnalisation
- ✅ **Footer réutilisable** : `DefaultFooter` avec prop `showHomeButton` conditionnel
- ✅ **Page Profile** : Affichage de la carte de guilde avec données sauvegardées
- ✅ **Page Connexion** : Affichage de la page de connexion
- ✅ **Dossier BACKEND && BDD** : Création basique et en cours... du serveur backend et de la BDD
- ✅ **Structures : Routes, Controllers, Services** : Ajout des fichiers correspond : user et profile
- ✅ **Middleware** : Authentification JWT pour gérer les pages accès à l'utilisateur connecter

## 🚀 Démarrage Rapide

### Pré-requis
- Node.js >= 20.19.0 ou >= 22.12.0
- npm
- MySQL

### Installation du FRONTEND : (dans le dossier frontend...)

```sh
npm install
```

### Lancement du frontend

```sh
npm run dev
```

### Installation du BACKEND :

```sh
npm install
```

### Lancement du backend

```sh
npm run start-dev
```

## 📋 Routes du FRONTEND

| Route          | Description                             |
|----------------|-----------------------------------------|
| `/`            | Page d'accueil avec introduction        |
| `/inscription` | Formulaire d'inscription personnage     |
| `/profile`     | Profil utilisateur avec carte de guilde |
| `/connexion`   | Formulaire de connexion du personnage   |
| `/about`       | Page à propos (en développement)        |

## 📋 Routes du BACKEND (app)

| Route        | Description        |
|--------------|--------------------|
│ `/`          │ Route Home         │
| `/users`     | Route Utilisateurs |
| `/me`        | Route Profil       |

## 📋 ENDPOINT de l'API :

| Route               | Description                                                    |
|---------------------|----------------------------------------------------------------|
| `GET /users/`       | Route pour obtenir la liste des infos des utilisateurs inscrit |
| `GET /users/:id`    | Route pour obtenir un utilisateur selon son id                 |
| `POST /users/`      | Route pour créer un utilisateur                                |
| `POST /users/login` | Route pour se connecter avec son email et son mot de passe     |
| `PUT /users/:id`    | Route pour modifier les infos d'un utilisateur par son id      |
| `DELETE /users/:id` | Route pour supprimer un utilisateur par son id                 |
|                     |                                                                |
| `GET /me/`          | Route pour obtenir les infos de l'utilisateur connecté         |
| `PUT /me/udpate`    | Route pour modifier les infos de l'utilisateur connecté        |
| `DELETE /me/delete` | Route pour supprimer l'utilisateur connecté                    |
|---------------------|----------------------------------------------------------------|


## 🎮 Système de Jeu

### Classes Disponibles
- **Guerrier** : Épée, Hache, Masse
- **Tank** : Bouclier, Masse, Hache
- **Archer** : Arc, Arbalète, Javelot
- **Mage** : Bâton magique, Sceptre mystique, Orbe de pouvoir
- **Voleur** : Dague, Fouet, Couteau de lancer
- **Invocateur** : Grimoire, Totem, Amulette de pouvoir
- **Soigneur** : Bâton de soin, Talisman, Orbe de vie
- **Nain** : Marteau de guerre, Hache à deux mains, Piochon enchanté
- **Fermier** : Fourche enchantée, Faux magique, Houlette mystique

## 🔮 Fonctionnalités

### Actuelles
- ✅ Page d'accueil immersive
- ✅ Formulaire d'inscription complet (nom, prénom, email, mot de passe, classe, arme, etc.)
- ✅ Validation du formulaire HTML5 + Vue
- ✅ Sauvegarde locale des données (localStorage)
- ✅ Modale de confirmation avec résumé des données
- ✅ Page profil avec carte de guilde personnalisée
- ✅ Métadonnées SEO et Open Graph
- ✅ Composants réutilisables (BaseModal, DefaultHeader, DefaultFooter)
- ✅ Page de connexion valide (en plusieurs utilisateur)
- ✅ BDD lié aux backend
- ✅ Serveur backend : CRUD de la route users, profil, et authentification JWT

### À Venir
- 🔜 Page à propos avec univers
- 🔜 Backend API (authentification, sauvegarde persistante) (en cours...)
- 🔜 Dashboard utilisateur
- 🔜 Système de jeu approfondi

## 🏗️ Architecture des Composants

### Composants Réutilisables du FRONTEND :
- **`BaseModal`** : Structure de base pour toutes les modales avec styles partagés
- **`DefaultHeader`** : Header configurable via props (`title`, `intro`) et slot pour contenu personnalisé
- **`DefaultFooter`** : Footer partagé avec prop `showHomeButton` pour masquer le bouton de retour

## 📝 Licence

MIT License - Voir le fichier [LICENSE](LICENSE) pour plus de détails.

### Pourquoi MIT ?
La licence MIT est une licence open source permissive qui permet :
- ✅ Utilisation commerciale du code
- ✅ Modification et distribution
- ✅ Utilisation privée
- ⚠️ Obligation de conserver l'attribution originale

Elle est idéale pour les projets open source qui veulent maximiser la compatibilité et l'adoption.
Cette licence autorise n'importe qui à utiliser, modifier et distribuer ce code, même commercialement, tant que le copyright original et la licence sont conservés. C'est une licence très permissive qui encourage le partage et la collaboration.

## 👨‍💻 Auteur

Magniez Clément - ProjetIsekai - Traduction et refactorisation d'un projet HTML/CSS/JS original vers Vue 3 (frontend) + développement d'un backend Node JS (API, BDD, logique...)