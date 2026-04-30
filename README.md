# 🚪 ProjetIsekai

Ce projet a pour objectif de plonger les utilisateurs dans un univers inspiré des Isekai (mondes parallèles), où ils peuvent créer un personnage, s’inscrire, se connecter et accéder à un profil personnalisé.

Le projet évolue actuellement vers une architecture **fullstack complète** :
- Frontend Vue 3 (Vite)
- Backend Node.js + Express
- Base de données MySQL
- Authentification JWT

Il s’agit d’une refactorisation progressive d’un ancien projet frontend HTML/CSS/JS personnel, désormais transformé en application moderne connectée à une API.

---

## 📖 Description

**ProjetIsekai** est une application web immersive permettant aux utilisateurs de :

- Découvrir l’univers via une page d’accueil
- Créer un personnage (nom, classe, arme, histoire…)
- S’inscrire via un formulaire complet avec validation
- Confirmer l’inscription via une modale de résumé
- Se connecter à un compte utilisateur
- Accéder à un profil personnel sécurisé
- Interagir avec un backend REST API

---

## 🛠️ Stack Technologique

### Frontend
- Vue 3 (Composition API)
- Vite
- Vue Router
- @vueuse/head

### Backend
- Node.js (^20.19.0 || >=22.12.0)
- Express
- MySQL2
- JSON Web Token (JWT)
- bcrypt
- dotenv
- nodemon

---

## 🔐 Fonctionnalités d’authentification

- Inscription utilisateur via API (`POST /users`)
- Connexion utilisateur (`POST /users/login`)
- Génération de token JWT
- Stockage du token côté client (localStorage)
- Accès protégé au profil via middleware JWT (`/me`)
- Protection des routes backend via middleware auth

---

## 📁 Architecture du projet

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
│   │   ├── services/
│   │   │   └── api.js                      # Fichier JS pour la config de la base URL (http://localhost:3000), puis pour intercepter le token automatiquement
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

---

## 🎯 Améliorations récentes

### 🔄 Refactor frontend
- Suppression du système localStorage utilisateur (ancien système)
- Passage à une API backend complète
- Gestion centralisée des appels API (axios)

### 🪄 Inscription améliorée
- Formulaire complet avec validation HTML5 + Vue
- Sélection de classe et arme dynamiques
- Limitation intelligente de l’histoire utilisateur
- Modale de confirmation avant création du compte

### 🔐 Authentification complète
- Système JWT mis en place
- Middleware backend de protection des routes (`/me`)
- Login sécurisé avec bcrypt
- Stockage token côté client

### 👤 Profil utilisateur
- Chargement des données depuis l’API `/me`
- Protection via token JWT
- Redirection automatique si non authentifié

---

## 🚀 Démarrage Rapide

### Pré-requis
- Node.js >= 20.19.0 ou >= 22.12.0
- npm
- MySQL

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Backend

```bash
cd backend
npm install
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

Chaque classe possède des armes spécifiques.

## 🔮 Fonctionnalités

### ✅ Actuelles
- Inscription complète avec modale de confirmation
- Connexion avec JWT
- Profil utilisateur sécurisé
- Backend REST structuré (controllers/services/routes)
- Authentification middleware
- UI Vue 3 modulaire
- API MySQL fonctionnelle

### 🔜 À Venir
- Pinia (state management auth)
- Axios interceptors (auto logout)
- Guards Vue Router avancés
- Amélioration UX (loading, errors globales)
- Déploiement (frontend + backend)
- Dashboard utilisateur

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

Magniez Clément
Projet Isekai – Refactorisation d’un projet frontend vers une application fullstack moderne (Vue 3 + Node.js + MySQL)