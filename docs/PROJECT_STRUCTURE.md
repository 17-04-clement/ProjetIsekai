```
ProjetIsekai/
│
├── backend/                                    # Dossier BACKEND
│   │
│   ├── src/                                    # Dossier src du backend
│   │   │
│   │   ├── config/                             # Dossier des fichiers JS de configuration (database, env)
│   │   │   │
│   │   │   ├── db.js
│   │   │   └── env.js
│   │   │
│   │   ├── controllers/                        # Dossier des controllers (.js)
│   │   │   │
│   │   │   ├── gameProgressControllers.js
│   │   │   ├── passwordControllers.js
│   │   │   ├── profileControllers.js
│   │   │   └── userControllers.js
│   │   │
│   │   ├── database/                           # Dossier des migrations de la base de données
│   │   │   └── migrations/
│   │   │       ├── 20260907120000_add_user_metadata.js
│   │   │       ├── 20260907130000_hash_legacy_passwords.js
│   │   │       ├── 20260927182000_create_password_reset_tokens.js
│   │   │       ├── 20261005190000_rename_user_sex_to_gender.js
│   │   │       └── 20261007220000_create_user_game_progress.js
│   │   │
│   │   ├── middleware/                         # Dossier des middleware (.js)
│   │   │   │
│   │   │   ├── admin.js
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   ├── logger.js
│   │   │   └── validate.js
│   │   │
│   │   ├── repositories/                       # Dossier des repositories (.js)
│   │   │   │
│   │   │   ├── gameProgressRepository.js
│   │   │   ├── passwordRepository.js
│   │   │   ├── profileRepository.js
│   │   │   └── userRepository.js
│   │   │
│   │   ├── routes/                             # Dossier des routes (.js)
│   │   │   │
│   │   │   ├── gameProgressRoutes.js
│   │   │   ├── passwordRoutes.js
│   │   │   ├── profileRoutes.js
│   │   │   └── userRoutes.js
│   │   │
│   │   ├── services/                           # Dossier des services (.js)
│   │   │   │
│   │   │   ├── gameProgressServices.js
│   │   │   ├── mailService.js
│   │   │   ├── passwordServices.js
│   │   │   ├── profileServices.js
│   │   │   └── userServices.js
│   │   │
│   │   │
│   │   ├── utils/                              # Dossier des fichiers JS utilitaires
│   │   │   │
│   │   │   ├── apiResponse.js
│   │   │   └── errors.js
│   │   │
│   │   ├── validators/                         # Dossier des fichiers JS des Schème (avec ZOD (pour la vérification des données))
│   │   │   │
│   │   │   ├── gameProgressSchema.js
│   │   │   ├── passwordSchemas.js
│   │   │   └── userSchemas.js
│   │   │
│   │   └── app.js                              # Fichier racine JS (l'app du backend)
│   │
│   ├── .env                                    # Variable d'environnement du projet (pas dans ce git évidemment...)
│   ├── knexfile.js                             # Configuration Knex pour les migrations
│   ├── package-lock.json                       # Fichier de package(lock) (NodeJS/npm)
│   ├── package.json                            # Fichier de package (NodeJS/npm)
│   └── server.js                               # Fichier JS du point d'entrée du serveur backend
│
|
├── frontend/                                   # Dossier FRONTEND
│   │
│   ├── public/                                 # Dossier public du site (icônes, images)
│   │   │
│   │   ├── icones/
│   │   │   └── faviconTerreIsekai.ico
│   │   └── images/
│   │       ├── FeuilleIncriptionBackground.jpg
│   │       ├── PaysageIsekai_1.jpg
│   │       ├── PaysageIsekai_2.jpg
│   │       ├── PaysageIsekai_3.jpg
│   │       ├── PaysageIsekai_4.jpg
│   │       ├── Portail Céleste Isekai.png
│   │       ├── bois-fond-2.jpg
│   │       └── bois-fond.jpg
│   │
│   ├── src/                                    # Dossier src du frontend
│   │   │
│   │   ├── assets/                             # Dossier du style global du site
│   │   │   │
│   │   │   └── main.css
│   │   │
│   │   ├── components/                         # Dossier des composants réutilisables du site
│   │   │   │
│   │   │   ├── BaseModal.vue
│   │   │   ├── DefaultFooter.vue
│   │   │   ├── DefaultHeader.vue
│   │   │   ├── DeleteAccountModal.vue
│   │   │   ├── DeleteUserModal.vue
│   │   │   ├── HomeModal.vue
│   │   │   ├── RegisterModal.vue
│   │   │   └── UpdateUserRoleModal.vue
│   │   │
│   │   ├── composables/                        # Dossier des logiques réutilisables utilisé dans les contenues des pages (page-contents)
│   │   │   │
│   │   │   ├── useAllUsers.js
│   │   │   ├── useAuth.js
│   │   │   ├── useCurrentUser.js
│   │   │   ├── useDeleteAccount.js
│   │   │   ├── useDeleteUser.js
│   │   │   ├── useForgotPassword.js
│   │   │   ├── useIsekaiGame.js
│   │   │   ├── useLogin.js
│   │   │   ├── useRegister.js
│   │   │   ├── useResetPassword.js
│   │   │   ├── useUpdateProfile.js
│   │   │   ├── useUpdateUserRole.js
│   │   │   ├── useUserListFilters.js
│   │   │
│   │   ├── constants/                          # Dossier des données du jeu
│   │   │   │
│   │   │   └── isekaiGame.js
│   │   │
│   │   ├── router/                             # Dossier de configuration du routeur (les différentes routes du site)
│   │   │   │
│   │   │   └── index.js
│   │   │
│   │   ├── services/                           # Dossier JS pour la config de la base URL (http://localhost:3000) et intercepter le token automatiquement
│   │   │   │
│   │   │   └── api.js
│   │   │
│   │   ├── utils/                              # Dossier des fichiers JS utilitaires
│   │   │   │
│   │   │   └── helpers.js
│   │   │
│   │   ├── views/                              # Dossier des différentes pages du site (et leurs contenus)
│   │   │   │
│   │   │   ├── page-contents/                  # Contenus principaux des différentes views
│   │   │   │   │
│   │   │   │   ├── DashboardAdminContent.vue
│   │   │   │   ├── DashboardContent.vue
│   │   │   │   ├── ForgotPasswordContent.vue
│   │   │   │   ├── HomeContent.vue
│   │   │   │   ├── IsekaiGameContent.vue
│   │   │   │   ├── LoginContent.vue
│   │   │   │   ├── ProfileContent.vue
│   │   │   │   ├── RegisterContent.vue
│   │   │   │   ├── ResetPasswordContent.vue
│   │   │   │   ├── UpdatePasswordContent.vue
│   │   │   │   ├── UpdateProfileContent.vue
│   │   │   │   ├── UrlNotFoundContent.vue
│   │   │   │   └── UserListContent.vue
│   │   │   │ 
│   │   │   ├── About.vue
│   │   │   ├── ForgotPassword.vue
│   │   │   ├── Home.vue
│   │   │   ├── Login.vue
│   │   │   ├── HomeDashboard.vue
│   │   │   ├── HomeDashboardAdmin.vue
│   │   │   ├── IsekaiGame.vue
│   │   │   ├── Profile.vue
│   │   │   ├── Register.vue
│   │   │   ├── ResetPassword.vue
│   │   │   ├── UpdatePassword.vue
│   │   │   ├── UpdateProfile.vue
│   │   │   ├── UrlNotFound.vue
│   │   │   └── UserList.vue
│   │   │
│   │   ├── App.vue                             # Fichier VueJS racine (l'app du frontend)
│   │   └── main.js                             # Fichier JS du point d'entrée de l'application
│   │
|   ├── index.html                              # Fichier d'entré HTML du site
│   ├── jsconfig.json                           # Fichier JS de configuration
│   ├── package-lock.json                       # Fichier de package-lock (NodeJS/npm)
│   ├── package.json                            # Fichier de package (NodeJS/npm)
│   └── vite.config.js                          # Fichier Vite
|
│
├── docs/                                       # Dossier documents du site (screens, fichier markdown, ...)
│   │
│   ├── screenshots/
│   │   ├── dashboard-user-admin.png
│   │   ├── dashboard.png
│   │   ├── game-intro.png
│   │   ├── home.png
│   │   └── login.png
│   │
│   ├── API_ROUTES.md
│   ├── SMTP_TROUBLESHOOTING.md
|   └── PROJECT_STRUCTURE.md
|
├── .gitignore                                  # La liste des dossiers/fichiers ignoré par Git
├── LICENSE                                     # Fichier de LICENSE (MIT)
└── README.md                                   # README.md du projet
```
