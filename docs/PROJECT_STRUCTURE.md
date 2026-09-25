```
ProjetIsekai/
│
├── backend/                                # Dossier BACKEND
│   ├── src/
│   │   ├── config/                         
│   │   │   ├── db.js                       # Fichier JS de configuration de la BDD
│   │   │   └── env.js                      # Fichier JS de configuration de l'environnement
│   │   ├── controllers/
│   │   │   ├── profileControllers.js       # Controller des routes Profile
│   │   │   └── userControllers.js          # Controller des routes User
│   │   ├── database/
│   │   │   └── migrations/...              # Fichiers JS des migrations de la BDD (Knex)
│   │   ├── middleware/
│   │   │   ├── admin.js                    # Fichier JS qui s'occupe de la gestion des utilisateurs administrateur du site
│   │   │   ├── auth.js                     # Fichier JS qui s'occupe de l'authentification JWT de l'utilisateur
│   │   │   ├── errorHandler.js             # Fichier JS qui s'occupe des erreurs
│   │   │   ├── logger.js                   # Fichier JS qui s'occupe de l'affichage dans la console du serveur et routes consomées
│   │   │   └── validate.js                 # Fichier JS qui s'occupe de la validité des données (formulaires) reçu de l'utilisateur
│   │   ├── repositories/
│   │   │   ├── profileRepository.js        # Fichier couche persistante pour un profile (utilisateur connecté)
│   │   │   └── userRepository.js           # Fichier couche persistante pour un utilisateur
│   │   ├── routes/
│   │   │   ├── profileRoutes.js            # Définition des routes Profile
│   │   │   └── userRoutes.js               # Définition des routes User
│   │   ├── services/
│   │   │   ├── profileServices.js          # Service des routes Profile
│   │   │   └── userServices.js             # Service des routes User
│   │   ├── utils/
│   │   │   └── errors.js                   # Fichier JS des erreurs HTTP
│   │   ├── validators/
│   │   │   └── userSchemas.js              # Fichier JS du Schèma d'un utilisateur (Bibliothèque ZOD (pour la vérification des données))
│   │   └── app.js                          # Fichier JS (l'app du backend)
│   ├── .env                                # Variable d'environnement du projet (pas dans ce git...)
│   ├── .knexfile                           # Fichier JS de configuration de Knex pour les migrations
│   ├── package-lock.json                   # fichier de package(lock) (NodeJS/npm)
│   ├── package.json                        # fichier de package (NodeJS/npm)
│   └── server.js                           # Serveur JS du backend
|
├── frontend/                               # Dossier FRONTEND (UI)
│   ├── public/
│   │   ├── icones/...                      # Icones du site
│   │   └── images/...                      # Images du site
│   ├── src/
│   │   ├── assets/
│   │   │   └── main.css                    # Styles globaux
│   │   ├── components/
│   │   │   ├── BaseModal.vue               # Composant modal réutilisable (styles partagés)
│   │   │   ├── DefaultFooter.vue           # Footer réutilisable avec prop showHomeButton
│   │   │   ├── DefaultHeader.vue           # Header réutilisable avec props/slots
│   │   │   ├── DeleteUserModal.vue         # Modale de confirmation/annulation de suppression d'un utilisateur
│   │   │   ├── HomeModal.vue               # Contenu principal de la modale d'accueil
│   │   │   ├── RegisterModal.vue           # Modale de confirmation de l'inscription
│   │   │   └── UpdateUserRoleModal.vue     # Modale de confirmation/annulation de mise à jour du rôle d'un utilisateur
│   │   ├── composables/
│   │   │   ├── useAllUsers.js              # Logique réutilisable de la récupération de tous les utilisateurs inscrit sur le site
│   │   │   ├── useAuth.js                  # Logique réutilisable de l'authentification (fonctions lié à la récupération du token, déconnexion, ect...)
│   │   │   ├── useCurrentUser.js           # Logique réutilisable de la récupération de l'utilisateur connecté
│   │   │   ├── useDeleteUser.js            # Logique réutilisable de la suppression d'un utilisateur inscrit sur le site
│   │   │   ├── useLogin.js                 # Logique réutilisable du formulaire de connexion
│   │   │   ├── useRegister.js              # Logique réutilisable du formulaire d'inscription
│   │   │   ├── useUpdateProfile.js         # Logique réutilisable du formulaire de mise à jour des informations (utilisateur connecté)
│   │   │   └── useUpdateUserRole.js        # Logique réutilisable de la mise à jour d'un rôle (utilisateur connecté)
│   │   ├── constants/
│   │   │   └── isekaiGame.js               # Données du jeu (classes, armes, emojis)
│   │   ├── router/
│   │   │   └── index.js                    # Configuration du routeur
│   │   ├── services/
│   │   │   └── api.js                      # Fichier JS pour la config de la base URL (http://localhost:3000), puis pour intercepter le token automatiquement
│   │   ├── utils/
│   │   │   └── helpers.js                  # Fonctions utilitaires (formatage, etc.)
│   │   ├── views/
│   │   │   ├── page-contents/
│   │   │   │   ├── DashboardAdminContent.vue       # Contenu principal du tableau de bord (de l'admistrateur connecté)
│   │   │   │   ├── DashboardContent.vue            # Contenu principal du tableau de bord (de l'utilsateur connecté)
│   │   │   │   ├── HomeContent.vue                 # Contenu principal de l'accueil principale du site
│   │   │   │   ├── LoginContent.vue                # Contenu principal de connexion du site
│   │   │   │   ├── ProfileContent.vue              # Contenu principal de l'affichage du profil (utilisateur connecté)
│   │   │   │   ├── RegisterContent.vue             # Contenu principal du formulaire d'inscription du site
│   │   │   │   ├── UpdatePasswordContent.vue       # Contenu principal du formulaire de modification du mot de passe (utilisateur connecté)
│   │   │   │   ├── UpdateProfileContent.vue        # Contenu principal du formulaire de mise à jour des informations (utilisateur connecté)
│   │   │   │   ├── UrlNotFoundContent.vue          # Contenu principal de mise à jour des informations (utilisateur connecté)
│   │   │   │   └── UserListContent.vue             # Contenu principal de la liste des utilisateurs (de l'admistrateur connecté)
│   │   │   ├── About.vue                       # Page à propos (en développement)
│   │   │   ├── Home.vue                        # Page d'accueil
│   │   │   ├── Login.vue                       # Page de connextion
│   │   │   ├── HomeDashboard.vue               # Page du tableau de bord (utilisateur connecté)
│   │   │   ├── HomeDashboardAdmin.vue          # Page du tableau de bord administrateur (administrateur connecté)
│   │   │   ├── Login.vue                       # Page de connexion
│   │   │   ├── Profile.vue                     # Page de profil utilisateur
│   │   │   ├── Register.vue                    # Page d'inscription
│   │   │   ├── UpdatePassword.vue              # Page de mise à jour du mot de passe de l'utilisateur
│   │   │   ├── UpdateProfile.vue               # Page de mise à jour des informations de l'utilisateur
│   │   │   ├── UrlNotFound.vue                 # Page url non trouvé (404)
│   │   │   └── UserList.vue                    # Page de la listes des utilisateurs (administrateur connecté)
│   │   ├── App.vue                         # Composant racine                             
│   │   └── main.js                         # Point d'entrée de l'application
|   ├── index.html                          # Fichier d'entré HTML de VueJS
│   ├── jsconfig.json                       # Fichier js de configuration (VueJS)
│   ├── package-lock.json                   # Fichier de package-lock (VueJS)
│   ├── package.json                        # Fichier de package (VueJS)
│   └── vite.config.js                      # Fichier vite de VueJS
|
├── docs/
│   ├── screenshots/...                     # Screens de l'application
|   └── PROJECT_STRUCTURE.md                # Fichier Markdown de la struture du projet (ce fichier que vous lizez)
|
├── .gitignore                              # La liste des fichiers ignoré par Git
├── LICENSE                                 # Fichier de LICENSE (MIT)
└── README.md                               # README.md du projet
```