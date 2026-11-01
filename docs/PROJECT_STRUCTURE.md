```
ProjetIsekai/
│
├── backend/                                    # Dossier BACKEND
│   │
│   ├── uploads/images/dungeons/                # Images téléversées (stockage local, ignoré par Git)
│   ├── src/                                    # Dossier src du backend
│   │   │
│   │   ├── config/                             # Dossier des fichiers JS de configuration (database, env)
│   │   │   │
│   │   │   ├── db.js
│   │   │   └── env.js
│   │   │
│   │   ├── controllers/                        # Dossier des controllers (.js)
│   │   │   │
│   │   │   ├── dungeonsControllers.js
│   │   │   ├── gameProgressControllers.js
│   │   │   ├── passwordControllers.js
│   │   │   ├── profileControllers.js
│   │   │   ├── uploadImageDungeonController.js
│   │   │   └── userControllers.js
│   │   │
│   │   ├── database/                           # Migrations et seeds Knex
│   │   │   ├── migrations/
│   │   │   │   ├── 20260906110000_create_users.js
│   │   │   │   ├── 20260927182000_create_password_reset_tokens.js
│   │   │   │   ├── 20261007220000_create_user_game_progress.js
│   │   │   │   ├── 20261011225500_create_dungeons.js
│   │   │   │   ├── 20261011230000_create_user_dungeons.js
│   │   │   │   ├── 20261024233000_add_image_url_to_dungeons.js
│   │   │   │   ├── 20261031230000_add_gold_range_to_dungeons.js
│   │   │   │   ├── 20261031231000_create_monsters.js
│   │   │   │   ├── 20261031231500_create_loots.js
│   │   │   │   ├── 20261031232000_create_monster_loots.js
│   │   │   │   ├── 20261031233000_create_dungeon_monsters.js
│   │   │   │   ├── 20261031233500_add_combat_stats_to_user_game_progress.js
│   │   │   │   └── 20261031234000_create_user_inventory.js
│   │   │   └── seeds/
│   │   │       ├── 001_dungeons.js
│   │   │       ├── 001_loots.js
│   │   │       ├── 001_monsters.js
│   │   │       ├── 002_dungeon_monsters.js
│   │   │       └── 003_monster_loots.js
│   │   │
│   │   ├── middleware/                         # Dossier des middleware (.js)
│   │   │   │
│   │   │   ├── admin.js
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   ├── logger.js
│   │   │   ├── uploadDungeonImage.js
│   │   │   └── validate.js
│   │   │
│   │   ├── repositories/                       # Dossier des repositories (.js)
│   │   │   │
│   │   │   ├── dungeonsRepository.js
│   │   │   ├── gameProgressRepository.js
│   │   │   ├── passwordRepository.js
│   │   │   ├── profileRepository.js
│   │   │   └── userRepository.js
│   │   │
│   │   ├── routes/                             # Dossier des routes (.js)
│   │   │   │
│   │   │   ├── dungeonsRoutes.js
│   │   │   ├── gameProgressRoutes.js
│   │   │   ├── passwordRoutes.js
│   │   │   ├── profileRoutes.js
│   │   │   ├── uploadDungeonImageRoutes.js
│   │   │   └── userRoutes.js
│   │   │
│   │   ├── services/                           # Dossier des services (.js)
│   │   │   │
│   │   │   ├── dungeonsServices.js
│   │   │   ├── gameProgressServices.js
│   │   │   ├── mailService.js
│   │   │   ├── passwordServices.js
│   │   │   ├── profileServices.js
│   │   │   ├── uploadDungeonImageServices.js
│   │   │   └── userServices.js
│   │   │
│   │   │
│   │   ├── utils/                              # Dossier des fichiers JS utilitaires
│   │   │   │
│   │   │   ├── apiResponse.js
│   │   │   ├── characterStats.js               # Valeurs de base des stats selon la classe
│   │   │   └── errors.js
│   │   │
│   │   ├── validators/                         # Dossier des fichiers JS des Schème (avec ZOD (pour la vérification des données))
│   │   │   │
│   │   │   ├── dungeonsSchema.js
│   │   │   ├── gameProgressSchema.js
│   │   │   ├── passwordSchemas.js
│   │   │   └── userSchemas.js
│   │   │
│   │   └── app.js                              # Fichier racine JS (l'app du backend)
│   │
│   ├── .env.example                            # Modèle des variables d'environnement backend
│   ├── knexfile.js                             # Configuration Knex pour migrations et seeds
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
│   │       ├── AdminDashboardBackground.jpg
│   │       ├── bois-fond-2.jpg
│   │       ├── bois-fond.jpg
│   │       ├── FeuilleIncriptionBackground.jpg
│   │       ├── FeuilleIsekaiBackground.jpg
│   │       ├── PaysageIsekai_1.jpg
│   │       ├── PaysageIsekai_2.jpg
│   │       ├── PaysageIsekai_3.jpg
│   │       ├── PaysageIsekai_4.jpg
│   │       ├── PaysageIsekai_5.jpg
│   │       ├── Portail Céleste Isekai.jpg
│   │       ├── Portail Céleste Isekai.png
│   │       └── UserDashboardBackground.jpg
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
│   │   │   ├── DeleteDungeonModal.vue
│   │   │   ├── DeleteUserModal.vue
│   │   │   ├── HomeModal.vue
│   │   │   ├── RegisterModal.vue
│   │   │   └── UpdateUserRoleModal.vue
│   │   │
│   │   ├── composables/                        # Dossier des logiques réutilisables utilisé dans les contenues des pages (page-contents)
│   │   │   │
│   │   │   ├── useAdminDungeonDetails.js
│   │   │   ├── useAdminDungeons.js
│   │   │   ├── useAdminUserDetails.js
│   │   │   ├── useAllUsers.js
│   │   │   ├── useAuth.js
│   │   │   ├── useCurrentUser.js
│   │   │   ├── useCreateDungeon.js
│   │   │   ├── useDeleteAccount.js
│   │   │   ├── useDeleteDungeon.js
│   │   │   ├── useDeleteUser.js
│   │   │   ├── useDungeonListFilters.js
│   │   │   ├── useForgotPassword.js
│   │   │   ├── useIsekaiGame.js
│   │   │   ├── useLogin.js
│   │   │   ├── useRegister.js
│   │   │   ├── useResetPassword.js
│   │   │   ├── useUpdateDungeon.js
│   │   │   ├── useUpdateProfile.js
│   │   │   ├── useUpdateUserRole.js
│   │   │   ├── useUserDungeonDetails.js
│   │   │   └── useUserListFilters.js
│   │   │
│   │   ├── constants/                          # Dossier des données du jeu
│   │   │   │
│   │   │   └── isekaiGame.js
│   │   │
│   │   ├── router/                             # Dossier de configuration du routeur (les différentes routes du site)
│   │   │   │
│   │   │   └── index.js
│   │   │
│   │   ├── services/                           # Configuration des appels HTTP et ajout automatique du token JWT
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
│   │   │   │   ├── AddDungeonContent.vue
│   │   │   │   ├── DashboardAdminContent.vue
│   │   │   │   ├── DashboardContent.vue
│   │   │   │   ├── DungeonListContent.vue
│   │   │   │   ├── DungeonDetailsAdminContent.vue
│   │   │   │   ├── DungeonDetailsUserContent.vue
│   │   │   │   ├── ForgotPasswordContent.vue
│   │   │   │   ├── HomeContent.vue
│   │   │   │   ├── IsekaiGameContent.vue
│   │   │   │   ├── LoginContent.vue
│   │   │   │   ├── ProfileContent.vue
│   │   │   │   ├── RegisterContent.vue
│   │   │   │   ├── ResetPasswordContent.vue
│   │   │   │   ├── UpdateDungeonContent.vue
│   │   │   │   ├── UpdatePasswordContent.vue
│   │   │   │   ├── UpdateProfileContent.vue
│   │   │   │   ├── UrlNotFoundContent.vue
│   │   │   │   ├── UserDetailsContent.vue
│   │   │   │   └── UserListContent.vue
│   │   │   │ 
│   │   │   ├── About.vue
│   │   │   ├── AddDungeon.vue
│   │   │   ├── DungeonList.vue
│   │   │   ├── DungeonDetailsAdmin.vue
│   │   │   ├── DungeonDetailsUser.vue
│   │   │   ├── ForgotPassword.vue
│   │   │   ├── Home.vue
│   │   │   ├── HomeDashboard.vue
│   │   │   ├── HomeDashboardAdmin.vue
│   │   │   ├── IsekaiGame.vue
│   │   │   ├── Login.vue
│   │   │   ├── Profile.vue
│   │   │   ├── Register.vue
│   │   │   ├── ResetPassword.vue
│   │   │   ├── UpdateDungeon.vue
│   │   │   ├── UpdatePassword.vue
│   │   │   ├── UpdateProfile.vue
│   │   │   ├── UrlNotFound.vue
│   │   │   ├── UserDetails.vue
│   │   │   └── UserList.vue
│   │   │
│   │   ├── App.vue                             # Fichier VueJS racine (l'app du frontend)
│   │   └── main.js                             # Fichier JS du point d'entrée de l'application
│   │
|   ├── .env.example                            # Modèle Vite pour l'URL de l'API
|   ├── index.html                              # Fichier d'entrée HTML du site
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
│   │   ├── dashboard-user.png
│   │   ├── dashboard-detail-game.png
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
