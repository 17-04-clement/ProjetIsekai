```
ProjetIsekai/
│
├── .github/                             # Dossier .github (non versionnées)
│   │
│   └── copilot-instructions.md
│
├── .postman/                            # Dossier .postman
│   │
│   └── resources.yaml
│
├── .vscode/                             # Dossier .vscode (non versionnées)
│   │
│   └── settings.json
│
├── backend/                             # Dossier Backend
│   │
│   ├── node_modules/...                 # Dossier node_modules (non versionnées)
│   │
│   ├── src/                             # Code source du backend
│   │   │
│   │   ├── config/                      # Configuration de l'application et de la base de données
│   │   │   │
│   │   │   ├── db.js
│   │   │   └── env.js
│   │   │
│   │   ├── controllers/                 # Traitement des requêtes HTTP, classé par domaine
│   │   │   │
│   │   │   ├── dungeons/
│   │   │   │   │
│   │   │   │   └── dungeonsControllers.js
│   │   │   │
│   │   │   ├── game/
│   │   │   │   │
│   │   │   │   ├── gameProgressControllers.js
│   │   │   │   ├── dungeonCombatControllers.js
│   │   │   │   ├── gameShopControllers.js
│   │   │   │   └── userDungeonsControllers.js
│   │   │   │
│   │   │   ├── items/
│   │   │   │   │
│   │   │   │   └── itemsControllers.js
│   │   │   │
│   │   │   ├── monsters/
│   │   │   │   │
│   │   │   │   └── monstersControllers.js
│   │   │   │
│   │   │   ├── passwords/
│   │   │   │   │
│   │   │   │   └── passwordControllers.js
│   │   │   │
│   │   │   ├── profile/
│   │   │   │   │
│   │   │   │   └── profileControllers.js
│   │   │   │
│   │   │   └── users/
│   │   │       │
│   │   │       └── userControllers.js
│   │   │
│   │   ├── database/                    # Migrations et seeds Knex
│   │   │   │
│   │   │   ├── migrations/
│   │   │   │   │
│   │   │   │   ├── 20260906110000_create_users.js
│   │   │   │   ├── 20260927182000_create_password_reset_tokens.js
│   │   │   │   ├── 20261007220000_create_user_game_progress.js
│   │   │   │   ├── 20261011225500_create_dungeons.js
│   │   │   │   ├── 20261011230000_create_user_dungeons.js
│   │   │   │   ├── 20261031231000_create_monsters.js
│   │   │   │   ├── 20261031231500_create_items.js
│   │   │   │   ├── 20261031232000_create_monster_loots.js
│   │   │   │   ├── 20261031233000_create_dungeon_monsters.js
│   │   │   │   ├── 20261031234000_create_user_inventory.js
│   │   │   │   ├── 20261203170000_create_user_dungeon_combat.js
│   │   │   │   └── 20261207190000_create_game_shop.js
│   │   │   │
│   │   │   └── seeds/
│   │   │       │
│   │   │       ├── 001_dungeons.js
│   │   │       ├── 001_items.js
│   │   │       ├── 001_monsters.js
│   │   │       ├── 002_monster_loots.js
│   │   │       ├── 003_dungeon_monsters.js
│   │   │       └── 004_items_shop.js
│   │   │
│   │   ├── middleware/                  # Middleware partagés et uploads
│   │   │   │
│   │   │   ├── dungeons/
│   │   │   │   │
│   │   │   │   └── uploadDungeonImage.js
│   │   │   │
│   │   │   ├── items/
│   │   │   │   │
│   │   │   │   └── uploadItemImage.js
│   │   │   │
│   │   │   ├── monsters/
│   │   │   │   │
│   │   │   │   └── uploadMonsterImage.js
│   │   │   │
│   │   │   ├── admin.js
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   ├── logger.js
│   │   │   └── validate.js
│   │   │
│   │   ├── repositories/                # Accès aux données, classés par domaine
│   │   │   │
│   │   │   ├── dungeons/
│   │   │   │   │
│   │   │   │   ├── dungeonAvailabilityRepository.js
│   │   │   │   └── dungeonsRepository.js
│   │   │   │
│   │   │   ├── game/
│   │   │   │   │
│   │   │   │   ├── dungeonCombatRepository.js
│   │   │   │   ├── gameProgressRepository.js
│   │   │   │   ├── gameShopRepository.js
│   │   │   │   └── userDungeonsRepository.js
│   │   │   │
│   │   │   ├── items/
│   │   │   │   │
│   │   │   │   └── itemsRepository.js
│   │   │   │
│   │   │   ├── monsters/
│   │   │   │   └── monstersRepository.js
│   │   │   │
│   │   │   ├── passwords/
│   │   │   │   │
│   │   │   │   └── passwordRepository.js
│   │   │   │
│   │   │   ├── profile/
│   │   │   │   │
│   │   │   │   └── profileRepository.js
│   │   │   │
│   │   │   └── users/
│   │   │       │
│   │   │       └── userRepository.js
│   │   │
│   │   ├── routes/                      # Routes HTTP, classées par domaine
│   │   │   │
│   │   │   ├── dungeons/
│   │   │   │   │
│   │   │   │   └── dungeonsRoutes.js
│   │   │   │
│   │   │   ├── game/
│   │   │   │   │
│   │   │   │   ├── gameProgressRoutes.js
│   │   │   │   ├── dungeonCombatRoutes.js
│   │   │   │   ├── gameShopRoutes.js
│   │   │   │   └── userDungeonsRoutes.js
│   │   │   │
│   │   │   ├── items/
│   │   │   │   │
│   │   │   │   └── itemsRoutes.js
│   │   │   │
│   │   │   ├── monsters/
│   │   │   │   │
│   │   │   │   └── monstersRoutes.js
│   │   │   │
│   │   │   ├── passwords/
│   │   │   │   │
│   │   │   │   └── passwordRoutes.js
│   │   │   │
│   │   │   ├── profile/
│   │   │   │   │
│   │   │   │   └── profileRoutes.js
│   │   │   │
│   │   │   └── users/
│   │   │       │
│   │   │       └── userRoutes.js
│   │   │
│   │   ├── services/                    # Logique métier, classée par domaine
│   │   │   │
│   │   │   ├── dungeons/
│   │   │   │   │
│   │   │   │   ├── dungeonsServices.js
│   │   │   │   └── uploadDungeonImageServices.js
│   │   │   │
│   │   │   ├── game/
│   │   │   │   │
│   │   │   │   ├── dungeonCombatServices.js
│   │   │   │   ├── gameProgressServices.js
│   │   │   │   ├── gameShopServices.js
│   │   │   │   └── userDungeonsServices.js
│   │   │   │
│   │   │   ├── items/
│   │   │   │   │
│   │   │   │   ├── itemsServices.js
│   │   │   │   └── uploadItemImageServices.js
│   │   │   │
│   │   │   ├── monsters/
│   │   │   │   │
│   │   │   │   ├── monstersServices.js
│   │   │   │   └── uploadMonsterImageServices.js
│   │   │   │
│   │   │   ├── passwords/
│   │   │   │   │
│   │   │   │   └── passwordServices.js
│   │   │   │
│   │   │   ├── profile/
│   │   │   │   │
│   │   │   │   └── profileServices.js
│   │   │   │
│   │   │   ├── users/
│   │   │   │   │
│   │   │   │   └── userServices.js
│   │   │   │
│   │   │   └── mailService.js
│   │   │
│   │   ├── utils/                       # Fonctions utilitaires partagées
│   │   │   │
│   │   │   ├── apiResponse.js
│   │   │   ├── characterStats.js
│   │   │   ├── errors.js
│   │   │   └── monsterLootUtils.js
│   │   │
│   │   ├── validators/                  # Schémas de validation Zod, classés par domaine
│   │   │   │
│   │   │   ├── dungeons/
│   │   │   │   │
│   │   │   │   └── dungeonsSchema.js
│   │   │   │
│   │   │   ├── game/
│   │   │   │   │
│   │   │   │   └── gameProgressSchema.js
│   │   │   │
│   │   │   ├── items/
│   │   │   │   │
│   │   │   │   └── itemsSchema.js
│   │   │   │
│   │   │   ├── monsters/
│   │   │   │   │
│   │   │   │   └── monstersSchema.js
│   │   │   │
│   │   │   ├── passwords/
│   │   │   │   │
│   │   │   │   └── passwordSchemas.js
│   │   │   │
│   │   │   └── users/
│   │   │       │
│   │   │       └── userSchemas.js
│   │   │
│   │   └── app.js                       # Configuration de l'application Express
│   │
│   ├── uploads/                         # Images téléversées (non versionnées)
│   │   │
│   │   └── images/
│   │       │
│   │       ├── dungeons/...
│   │       │
│   │       ├── items/...
│   │       │
│   │       └── monsters/...
│   │
│   ├── .env                            # Fichier .env (non versionnées)
│   ├── .env.example                    # Modèle des variables d'environnement backend
│   ├── eslint.config.js                # Configuration de ESLint
│   ├── knexfile.js                     # Configuration Knex pour migrations et seeds
│   ├── package.json                    # Dépendances et commandes npm
│   ├── package-lock.json               # Verrouillage des dépendances npm
│   └── server.js                       # Point d'entrée du serveur backend
│
├── frontend/                           # Dossier Frontend
│   │
│   ├── .vscode/                        # Dossier .vscode (non versionnées)
│   │   │
│   │   ├── extensions.json
│   │   └── settings.json
│   │
│   ├── node_modules/...                # Dossier node_modules (non versionnées)
│   │
│   ├── public/
│   │   │
│   │   ├── icones/
│   │   │   │
│   │   │   └── faviconTerreIsekai.ico
│   │   │
│   │   └── images/
│   │       │
│   │       ├── AdminDashboardBackground.jpg
│   │       ├── bois-fond-2.jpg
│   │       ├── bois-fond.jpg
│   │       ├── FeuilleIncriptionBackground.jpg
│   │       ├── FeuilleIncriptionBackground2.jpg
│   │       ├── PaysageIsekai_1.jpg
│   │       ├── PaysageIsekai_2.jpg
│   │       ├── PaysageIsekai_3.jpg
│   │       ├── PaysageIsekai_4.jpg
│   │       ├── PaysageIsekai_5.jpg
│   │       ├── Portail Céleste Isekai.jpg
│   │       ├── Portail Céleste Isekai.png
│   │       ├── logo-game-attack.png
│   │       ├── logo-game-defense.png
│   │       ├── logo-game-potions.png
│   │       ├── logo-game-skill.png
│   │       └── UserDashboardBackground.jpg
│   │
│   ├── src/                            # Code source du frontend
│   │   │
│   │   ├── assets/
│   │   │   │
│   │   │   └── main.css
│   │   │
│   │   ├── components/
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   │
│   │   │   │   └── RegisterModal.vue
│   │   │   │
│   │   │   ├── dungeons/
│   │   │   │   │
│   │   │   │   ├── DeleteDungeonModal.vue
│   │   │   │   ├── DeleteDungeonMonsterModal.vue
│   │   │   │   └── UpdateDungeonMonsterPositionModal.vue
│   │   │   │
│   │   │   ├── game/
│   │   │   │   │
│   │   │   │   ├── DeleteShopItemModal.vue
│   │   │   │   ├── FinalDungeonModale.vue
│   │   │   │   ├── InventoryWrapper.vue
│   │   │   │   └── UpdateShopItemModal.vue
│   │   │   │
│   │   │   ├── home/
│   │   │   │   │
│   │   │   │   └── HomeModal.vue
│   │   │   │
│   │   │   ├── items/
│   │   │   │   │
│   │   │   │   └── DeleteItemModal.vue
│   │   │   │
│   │   │   ├── monsters/
│   │   │   │   │
│   │   │   │   ├── DeleteMonsterLootModal.vue
│   │   │   │   ├── DeleteMonsterModal.vue
│   │   │   │   └── UpdateMonsterLootModal.vue
│   │   │   │
│   │   │   ├── users/
│   │   │   │   │
│   │   │   │   ├── DeleteAccountModal.vue
│   │   │   │   ├── DeleteUserModal.vue
│   │   │   │   └── UpdateUserRoleModal.vue
│   │   │   │
│   │   │   ├── BaseModal.vue
│   │   │   ├── DefaultFooter.vue
│   │   │   └── DefaultHeader.vue
│   │   │
│   │   ├── composables/
│   │   │   │
│   │   │   ├── admin/
│   │   │   │   │
│   │   │   │   └── useAdminTableScroll.js
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   │
│   │   │   │   ├── useAuth.js
│   │   │   │   ├── useLogin.js
│   │   │   │   └── useRegister.js
│   │   │   │
│   │   │   ├── dungeons/
│   │   │   │   │
│   │   │   │   ├── useAdminAllDungeons.js
│   │   │   │   ├── useAdminCreateDungeon.js
│   │   │   │   ├── useAdminDeleteDungeon.js
│   │   │   │   ├── useAdminDungeonDetails.js
│   │   │   │   ├── useAdminDungeonMonsters.js
│   │   │   │   ├── useAdminUpdateDungeon.js
│   │   │   │   ├── useDungeonListFilters.js
│   │   │   │   ├── useDungeonMonsterListFilters.js
│   │   │   │   ├── useUserAllDungeons.js
│   │   │   │   ├── useUserDungeonDetails.js
│   │   │   │   └── useUserDungeonMonsters.js
│   │   │   │
│   │   │   ├── game/
│   │   │   │   │
│   │   │   │   ├── useShopListFilter.js
│   │   │   │   ├── useUserDungeonCombat.js
│   │   │   │   ├── useUserGameIntro.js
│   │   │   │   ├── useUserIsekaiGame.js
│   │   │   │   └── useUserShopInventory.js
│   │   │   │
│   │   │   ├── items/
│   │   │   │   │
│   │   │   │   ├── useAdminCreateItem.js
│   │   │   │   ├── useAdminDeleteItem.js
│   │   │   │   ├── useAdminItemDetails.js
│   │   │   │   ├── useAdminUpdateItem.js
│   │   │   │   ├── useItemListFilter.js
│   │   │   │   └── useUserAllItems.js
│   │   │   │
│   │   │   ├── monsters/
│   │   │   │   │
│   │   │   │   ├── useAdminAllMonsters.js
│   │   │   │   ├── useAdminCreateMonster.js
│   │   │   │   ├── useAdminDeleteMonster.js
│   │   │   │   ├── useAdminMonsterDetails.js
│   │   │   │   ├── useAdminMonsterLoots.js
│   │   │   │   ├── useAdminUpdateMonster.js
│   │   │   │   ├── useMonsterListFilters.js
│   │   │   │   ├── useMonsterLootListFilters.js
│   │   │   │   ├── useUserAllMonsters.js
│   │   │   │   ├── useUserMonsterDetails.js
│   │   │   │   └── useUserMonsterLoots.js
│   │   │   │
│   │   │   ├── passwords/
│   │   │   │   │
│   │   │   │   ├── useForgotPassword.js
│   │   │   │   └── useResetPassword.js
│   │   │   │
│   │   │   ├── profile/
│   │   │   │   │
│   │   │   │   ├── useCurrentUser.js
│   │   │   │   ├── useUserDeleteAccount.js
│   │   │   │   ├── useUserGameProgress.js
│   │   │   │   ├── useUserGameInventory.js
│   │   │   │   └── useUserUpdateProfile.js
│   │   │   │
│   │   │   └── users/
│   │   │       │
│   │   │       ├── useAdminAllUsers.js
│   │   │       ├── useAdminDeleteUser.js
│   │   │       ├── useAdminUpdateUserRole.js
│   │   │       ├── useAdminUserDetails.js
│   │   │       └── useUserListFilters.js
│   │   │
│   │   ├── constants/
│   │   │   │
│   │   │   └── isekaiGame.js
│   │   │
│   │   ├── router/
│   │   │   │
│   │   │   └── index.js
│   │   │
│   │   ├── services/
│   │   │   │
│   │   │   └── api.js
│   │   │
│   │   ├── utils/
│   │   │   │
│   │   │   └── helpers.js
│   │   │
│   │   ├── views/
│   │   │   │
│   │   │   ├── page-contents/
│   │   │   │   │
│   │   │   │   ├── auth/
│   │   │   │   │   │
│   │   │   │   │   ├── LoginContent.vue
│   │   │   │   │   └── RegisterContent.vue
│   │   │   │   │
│   │   │   │   ├── dashboard/
│   │   │   │   │   │
│   │   │   │   │   ├── DashboardAdminContent.vue
│   │   │   │   │   └── DashboardContent.vue
│   │   │   │   │
│   │   │   │   ├── dungeons/
│   │   │   │   │   │
│   │   │   │   │   ├── AddDungeonContent.vue
│   │   │   │   │   ├── AddDungeonMonsterContent.vue
│   │   │   │   │   ├── DungeonDetailsAdminContent.vue
│   │   │   │   │   ├── DungeonListContent.vue
│   │   │   │   │   ├── ManageDungeonMonstersContent.vue
│   │   │   │   │   └── UpdateDungeonContent.vue
│   │   │   │   │
│   │   │   │   ├── game/
│   │   │   │   │   │
│   │   │   │   │   ├── BestiaryContent.vue
│   │   │   │   │   ├── DungeonDetailsUserContent.vue
│   │   │   │   │   ├── DungeonUserGameContent.vue
│   │   │   │   │   ├── GameShopAddItemContent.vue
│   │   │   │   │   ├── GameShopInventoryContent.vue
│   │   │   │   │   ├── GameShopItemDetailsAdminContent.vue
│   │   │   │   │   ├── GameShopListContent.vue
│   │   │   │   │   ├── IsekaiGameContent.vue
│   │   │   │   │   ├── MonsterDetailsUserContent.vue
│   │   │   │   │   └── UserInventoryContent.vue
│   │   │   │   │
│   │   │   │   ├── items/
│   │   │   │   │   │
│   │   │   │   │   ├── AddItemContent.vue
│   │   │   │   │   ├── ItemDetailsAdminContent.vue
│   │   │   │   │   ├── ItemListContent.vue
│   │   │   │   │   └── UpdateItemContent.vue
│   │   │   │   │
│   │   │   │   ├── monsters/
│   │   │   │   │   │
│   │   │   │   │   ├── AddMonsterContent.vue
│   │   │   │   │   ├── AddMonsterLootContent.vue
│   │   │   │   │   ├── ManageMonsterLootsContent.vue
│   │   │   │   │   ├── MonsterDetailsAdminContent.vue
│   │   │   │   │   ├── MonsterListContent.vue
│   │   │   │   │   └── UpdateMonsterContent.vue
│   │   │   │   │
│   │   │   │   ├── passwords/
│   │   │   │   │   │
│   │   │   │   │   ├── ForgotPasswordContent.vue
│   │   │   │   │   ├── ResetPasswordContent.vue
│   │   │   │   │   └── UpdatePasswordContent.vue
│   │   │   │   │
│   │   │   │   ├── profile/
│   │   │   │   │   │
│   │   │   │   │   ├── ProfileContent.vue
│   │   │   │   │   └── UpdateProfileContent.vue
│   │   │   │   │
│   │   │   │   ├── users/
│   │   │   │   │   │
│   │   │   │   │   ├── UserDetailsContent.vue
│   │   │   │   │   └── UserListContent.vue
│   │   │   │   │
│   │   │   │   ├── AboutContent.vue
│   │   │   │   ├── HomeContent.vue
│   │   │   │   └── UrlNotFoundContent.vue
│   │   │   │
│   │   │   ├── views-auth/
│   │   │   │   │
│   │   │   │   ├── Login.vue
│   │   │   │   └── Register.vue
│   │   │   │
│   │   │   ├── views-dashboard/
│   │   │   │   │
│   │   │   │   ├── HomeDashboard.vue
│   │   │   │   └── HomeDashboardAdmin.vue
│   │   │   │
│   │   │   ├── views-dungeons/
│   │   │   │   │
│   │   │   │   ├── AddDungeon.vue
│   │   │   │   ├── AddDungeonMonster.vue
│   │   │   │   ├── DungeonDetailsAdmin.vue
│   │   │   │   ├── DungeonList.vue
│   │   │   │   ├── ManageDungeonMonsters.vue
│   │   │   │   └── UpdateDungeon.vue
│   │   │   │
│   │   │   ├── views-game/
│   │   │   │   │
│   │   │   │   ├── Bestiary.vue
│   │   │   │   ├── DungeonDetailsUser.vue
│   │   │   │   ├── DungeonUserGame.vue
│   │   │   │   ├── GameShop.vue
│   │   │   │   ├── GameShopAddItem.vue
│   │   │   │   ├── GameShopItemDetailsAdmin.vue
│   │   │   │   ├── GameShopList.vue
│   │   │   │   ├── IsekaiGame.vue
│   │   │   │   ├── MonsterDetailsUser.vue
│   │   │   │   └── UserInventory.vue
│   │   │   │
│   │   │   ├── views-items/
│   │   │   │   │
│   │   │   │   ├── AddItem.vue
│   │   │   │   ├── ItemDetailsAdmin.vue
│   │   │   │   ├── ItemList.vue
│   │   │   │   └── UpdateItem.vue
│   │   │   │
│   │   │   ├── views-monsters/
│   │   │   │   │
│   │   │   │   ├── AddMonster.vue
│   │   │   │   ├── AddMonsterLoot.vue
│   │   │   │   ├── ManageMonsterLoots.vue
│   │   │   │   ├── MonsterDetailsAdmin.vue
│   │   │   │   ├── MonsterList.vue
│   │   │   │   └── UpdateMonster.vue
│   │   │   │
│   │   │   ├── views-passwords/
│   │   │   │   │
│   │   │   │   ├── ForgotPassword.vue
│   │   │   │   ├── ResetPassword.vue
│   │   │   │   └── UpdatePassword.vue
│   │   │   │
│   │   │   ├── views-profile/
│   │   │   │   │
│   │   │   │   ├── Profile.vue
│   │   │   │   └── UpdateProfile.vue
│   │   │   │
│   │   │   ├── views-users/
│   │   │   │   │
│   │   │   │   ├── UserDetails.vue
│   │   │   │   └── UserList.vue
│   │   │   │
│   │   │   ├── About.vue
│   │   │   ├── Home.vue
│   │   │   └── UrlNotFound.vue
│   │   │
│   │   ├── App.vue
│   │   └── main.js
│   │
│   ├── .env                            # Fichier .env (non versionnées)
│   ├── .env.example                    # Modèle des variables d'environnement backend
│   ├── eslint.config.js                # Configuration de ESLint
│   ├── index.html                      # Fichier d'entrée du frontend
│   ├── jsconfig.json                   # Configuration du projet (alias, renommage, ...)
│   ├── package.json                    # Dépendances et commandes npm
│   ├── package-lock.json               # Verrouillage des dépendances npm
│   └── vite.config.js                  # Configuration de Vite
│
├── docs/                               # Dossier documents du site (screens, fichier markdown, ...)
│   │
│   ├── screenshots/
│   │   │
│   │   ├── dashboard-user-admin.png
│   │   ├── dashboard-user.png
│   │   ├── dungeon-detail-game.png
│   │   ├── game-intro.png
│   │   ├── game-shop-buy.png
│   │   ├── game-shop-sell.png
│   │   ├── home.png
│   │   ├── login.png
│   │   ├── player_inventory.png
│   │   └── schémas_tables_BDD_projet.png
│   │
│   ├── API_ROUTES.md
│   ├── SMTP_TROUBLESHOOTING.md
│   └── PROJECT_STRUCTURE.md
│
├── postman/
│   │
│   ├── collections/
│   │   │
│   │   └── Projet Isekai/
│   │       │
│   │       ├── .ressources/
│   │       ├── Dungeons API/
│   │       ├── Forgot & Reset Password API/
│   │       ├── Game API/
│   │       ├── Item API/
│   │       ├── Monster API/
│   │       ├── Profile API/
│   │       └── User API/
│   │
│   ├── documents/
│   ├── environments/
│   ├── flows/
│   ├── globals/
│   ├── mock/
│   └── specs/
│
├── .gitignore                                  # La liste des dossiers/fichiers ignoré par Git
├── LICENSE                                     # Fichier de LICENSE (MIT)
└── README.md                                   # README.md du projet
```
