# 🌐 Routes API et navigation frontend

Ce document décrit les routes HTTP exposées par l'API backend, les routes de navigation du frontend et les principales données associées à la progression du jeu.

## API backend

Toutes les réponses de l'API utilisent la même enveloppe JSON. `data` vaut `null` lorsqu'une route ne renvoie pas de contenu métier.

```json
{
  "success": true,
  "message": "API ProjetIsekai opérationnelle",
  "data": {
    "status": "API en ligne"
  }
}
```

En cas d'erreur, `success` vaut `false`, `message` décrit le problème et `data` contient éventuellement des informations complémentaires (par exemple `data.details` pour les erreurs de validation).

### 🩺 État de l'API

| Méthode | Route | Accès  | Description                     |
|---------|-------|--------|---------------------------------|
| `GET`   | `/`   | Public | Vérifier que l'API est en ligne |

### 🔐 Authentification

| Méthode | Route          | Accès  | Description                                      |
|---------|----------------|--------|--------------------------------------------------|
| `POST`  | `/users/`      | Public | Créer un compte utilisateur                      |
| `POST`  | `/users/login` | Public | Se connecter avec son e-mail et son mot de passe |

### 🔑 Réinitialisation du mot de passe

| Méthode | Route                       | Accès  | Description                                     |
|---------|-----------------------------|--------|-------------------------------------------------|
| `POST`  | `/password/forgot-password` | Public | Demander un lien de réinitialisation par e-mail |
| `POST`  | `/password/reset-password`  | Public | Réinitialiser son mot de passe avec le token    |

### 👤 Administration des utilisateurs

Toutes ces routes nécessitent un JWT valide et le rôle administrateur.

| Méthode  | Route                    | Description                                  |
|----------|--------------------------|----------------------------------------------|
| `GET`    | `/users/`                | Récupérer tous les utilisateurs              |
| `GET`    | `/users/:id`             | Récupérer un utilisateur par son identifiant |
| `PUT`    | `/users/:id`             | Modifier les informations d'un utilisateur   |
| `PATCH`  | `/users/update-role/:id` | Modifier le rôle d'un utilisateur            |
| `DELETE` | `/users/:id`             | Supprimer un utilisateur                     |

La modification du rôle attend un corps JSON contenant `role`, dont la seule valeur acceptée est `user` ou `admin`. L'identifiant de l'utilisateur doit être un entier positif.

### 👤 Profil utilisateur

Toutes ces routes nécessitent un JWT valide et agissent sur le compte connecté.

| Méthode  | Route          | Description                             |
|----------|----------------|-----------------------------------------|
| `GET`    | `/me`          | Récupérer son profil                    |
| `PATCH`  | `/me/update`   | Modifier les informations de son profil |
| `PATCH`  | `/me/password` | Modifier son mot de passe               |
| `DELETE` | `/me/delete`   | Supprimer son compte                    |

### 🎮 Progression du jeu

Toutes ces routes nécessitent un JWT valide. La progression est propre à l'utilisateur connecté : son identifiant est extrait du token et n'est pas fourni dans l'URL.

| Méthode | Route                       | Description                                                                             |
|---------|-----------------------------|-----------------------------------------------------------------------------------------|
| `GET`   | `/game-progress`            | Récupérer sa progression (niveau, expérience, or, statistiques, inventaire et état de l'introduction) |
| `PATCH` | `/game-progress/intro-seen` | Enregistrer que l'introduction de l'aventure a été vue                                  |

Ces routes renvoient les données de progression de l'utilisateur, la seconde après mise à jour.

### 🏰 Donjons

Toutes ces routes nécessitent un JWT valide. Les routes d'administration nécessitent également le rôle `admin`.

| Méthode  | Route                 | Accès          | Description                                                                  |
|----------|-----------------------|----------------|------------------------------------------------------------------------------|
| `GET`    | `/dungeons`           | Connecté       | Récupérer les donjons actifs, triés par niveau requis puis par nom           |
| `GET`    | `/dungeons/:id`       | Connecté       | Récupérer un donjon actif par son identifiant                                |
| `GET`    | `/dungeons/:id/monsters` | Connecté     | Récupérer les monstres disponibles d'un donjon actif et leur position           |
| `GET`    | `/dungeons/admin`     | Administrateur | Récupérer tous les donjons, actifs ou non                                    |
| `GET`    | `/dungeons/admin/:id` | Administrateur | Récupérer un donjon par son identifiant, y compris s'il est désactivé        |
| `GET`    | `/dungeons/admin/:id/monsters` | Administrateur | Récupérer les monstres associés, même si le donjon est désactivé |
| `POST`   | `/dungeons`           | Administrateur | Créer un donjon désactivé avec une image dans une requête `multipart/form-data` |
| `POST`   | `/dungeons/:id/monsters` | Administrateur | Ajouter un ou plusieurs monstres à la fin de la liste d'un donjon |
| `DELETE` | `/dungeons/:id/monsters/:position` | Administrateur | Retirer une association monstre-donjon et réajuster les positions |
| `PATCH`  | `/dungeons/:id/monsters/:position` | Administrateur | Déplacer un monstre vers une autre position du donjon |
| `PATCH`  | `/dungeons/:id`       | Administrateur | Modifier les champs du donjon et éventuellement remplacer son image         |
| `DELETE` | `/dungeons/:id`       | Administrateur | Supprimer définitivement un donjon et les historiques qui lui sont associés  |

Les réponses des routes de donjons incluent les champs `image_url`, `gold_min` et `gold_max`. Les identifiants de donjon utilisent des minuscules, des chiffres et des tirets bas (`_`). La création attend les champs `id`, `name`, `required_level`, `gold_min`, `gold_max`, `description` et le fichier obligatoire `image` (JPEG, PNG ou WebP, 5 Mo maximum), envoyés en `multipart/form-data`; le nouveau donjon est toujours créé désactivé. Les bornes d'or sont des entiers non signés, facultatifs côté API (valeur par défaut `0`) et la borne minimale ne peut pas dépasser la borne maximale. L'image est enregistrée par le backend et son URL est associée au donjon créé. Une mise à jour `PATCH` accepte un ou plusieurs champs parmi `name`, `required_level`, `gold_min`, `gold_max`, `description`, `image_url` et `is_active`; un donjon ne peut pas être activé tant qu'il ne contient aucun monstre disponible. Pour remplacer l'image, envoyer le fichier `image` dans une requête `multipart/form-data`. Si aucun fichier n'est envoyé, l'image actuelle est conservée. Si le fichier sélectionné est strictement identique octet par octet à l'image actuelle, le fichier existant est conservé. Lorsqu'une image gérée localement est remplacée avec succès, l'ancien fichier est supprimé du serveur. La suppression définitive d'un donjon supprime aussi son image si elle est stockée localement par l'application; les images externes ne sont pas supprimées.

L'ajout attend un corps JSON contenant `monster_ids`, un tableau d'identifiants numériques. Seuls les monstres disponibles peuvent être associés. Les associations sont enregistrées ensemble dans une transaction et reçoivent les positions suivantes du donjon, dans l'ordre du tableau. Une liste vide ou contenant des identifiants en double est refusée.

La suppression cible la position de l'association dans le donjon afin de ne pas supprimer la fiche globale du monstre. Les positions suivantes sont compactées; si le dernier monstre disponible est retiré, le donjon est automatiquement désactivé. Les routes publiques des donjons masquent aussi tout monstre indisponible et les donjons qui n'ont aucun monstre disponible.

La modification de position attend un corps JSON contenant `new_position` entre `1` et le nombre actuel de monstres. Le monstre est déplacé à cette place et les autres associations sont décalées dans une transaction.

### 🖼️ Images des donjons

| Méthode | Route                        | Accès          | Description                                                        |
|---------|------------------------------|----------------|--------------------------------------------------------------------|
| `GET`   | `/images/dungeons/:filename` | Public         | Consulter une image de donjon enregistrée par le backend          |

La création et la modification d'un donjon téléversent l'image directement via le champ fichier `image` de leurs routes respectives. Les fichiers sont stockés dans `backend/uploads/images/dungeons/`; le serveur les expose publiquement sous `/images/dungeons/`. En production, ce dossier doit être conservé sur un stockage persistant pour éviter la perte des images après un redémarrage ou un redéploiement.

### 👾 Monstres

Toutes ces routes nécessitent un JWT valide. Les routes de création, modification et suppression nécessitent également le rôle `admin`.

| Méthode  | Route          | Accès          | Description                                                      |
|----------|----------------|----------------|------------------------------------------------------------------|
| `GET`    | `/monsters`           | Connecté       | Récupérer les monstres disponibles dans le jeu                     |
| `GET`    | `/monsters/admin`     | Administrateur | Récupérer tous les monstres, disponibles ou non                    |
| `GET`    | `/monsters/admin/:id` | Administrateur | Récupérer un monstre, même s'il est indisponible                    |
| `GET`    | `/monsters/admin/:id/loots` | Administrateur | Récupérer les butins associés, même si le monstre est indisponible |
| `GET`    | `/monsters/:id`       | Connecté       | Récupérer un monstre par son identifiant numérique                |
| `GET`    | `/monsters/:id/loots` | Connecté       | Récupérer le monstre, ses loots, chances de drop et quantités     |
| `POST`   | `/monsters`           | Administrateur | Créer un monstre indisponible avec une image obligatoire           |
| `POST`   | `/monsters/:id/loots` | Administrateur | Associer plusieurs butins avec chances et quantités                |
| `PATCH`  | `/monsters/:id/loots/:lootId` | Administrateur | Modifier une association butin-monstre                     |
| `DELETE` | `/monsters/:id/loots/:lootId` | Administrateur | Retirer une association; sans butin le monstre et les donjons concernés sont désactivés |
| `PATCH`  | `/monsters/:id`       | Administrateur | Modifier les informations et la disponibilité du monstre          |
| `DELETE` | `/monsters/:id`       | Administrateur | Supprimer définitivement un monstre et désactiver les donjons devenus vides |

La création attend `slug`, `name`, `description`, `max_health`, `attack`, `defense` et `experience_reward` (entier positif ou nul), ainsi que le fichier `image` obligatoire en `multipart/form-data` (JPEG, PNG ou WebP, 5 Mo maximum). Le monstre est créé indisponible. Pour le rendre disponible dans le bestiaire et les rencontres de donjons, associez-lui au moins un butin puis envoyez `is_available: true` avec une mise à jour `PATCH`. Retirer son dernier butin le rend automatiquement indisponible; les donjons qui n'ont alors plus aucun monstre disponible sont désactivés. Rendre un monstre indisponible via `PATCH` applique la même règle. La suppression d'un monstre supprime ses associations aux donjons; les donjons qui n'ont alors plus aucun monstre disponible sont désactivés et les positions restantes sont compactées. Une mise à jour `PATCH` peut également recevoir le fichier `image` pour remplacer l'image actuelle. Les images téléversées sont stockées dans `backend/uploads/images/monsters/` et servies publiquement sous `/images/monsters/`.

L'ajout de butins attend un corps JSON `loots` contenant un ou plusieurs objets avec `loot_id`, `drop_chance` (de 0 à 100), `quantity_min` et `quantity_max`. La quantité minimale ne peut pas dépasser la quantité maximale. Les monstres indisponibles ne sont pas retournés par les routes publiques; les donjons visibles dans le jeu doivent également contenir au moins un monstre disponible.

| Méthode | Route                        | Accès  | Description                                            |
|---------|------------------------------|--------|--------------------------------------------------------|
| `GET`   | `/images/monsters/:filename` | Public | Consulter une image de monstre téléversée par le backend |

### 🎁 Loots

Toutes ces routes nécessitent un JWT valide. Les routes de création, modification et suppression nécessitent également le rôle `admin`.

| Méthode  | Route        | Accès          | Description                                                        |
|----------|--------------|----------------|--------------------------------------------------------------------|
| `GET`    | `/loots`     | Connecté       | Récupérer tous les loots                                           |
| `GET`    | `/loots/:id` | Connecté       | Récupérer un loot par son identifiant numérique                    |
| `POST`   | `/loots`     | Administrateur | Créer un loot avec une image obligatoire                           |
| `PATCH`  | `/loots/:id` | Administrateur | Modifier les informations d'un loot et éventuellement son image   |
| `DELETE` | `/loots/:id` | Administrateur | Supprimer définitivement un loot et ses associations               |

La création accepte les champs `slug`, `name` et `description`, ainsi qu'un fichier `image` obligatoire en `multipart/form-data` (JPEG, PNG ou WebP, 5 Mo maximum). Une mise à jour `PATCH` accepte un ou plusieurs de ces champs, une URL `image_url` ou un fichier `image` facultatif pour remplacer l'image. Les images téléversées sont stockées dans `backend/uploads/images/loots/` et servies publiquement sous `/images/loots/`. La suppression d'un loot supprime également ses associations dans `monster_loots` et `user_inventory` via les clés étrangères en cascade. Les monstres qui n'ont alors plus aucun butin sont automatiquement rendus indisponibles, ainsi que les donjons qui n'ont plus de monstre disponible.

| Méthode | Route                     | Accès  | Description                                         |
|---------|---------------------------|--------|-----------------------------------------------------|
| `GET`   | `/images/loots/:filename` | Public | Consulter une image de loot téléversée par le backend |

## Routes frontend

Le routeur Vue associe les URL ci-dessous aux pages de l'application. Les pages de l'espace personnel, dont le mini-jeu, sont réservées aux utilisateurs connectés. Les pages d'administration vérifient en plus le rôle `admin`.

| URL frontend                         | Accès          | Page                                           |
|--------------------------------------|----------------|------------------------------------------------|
| `/`                                  | Public         | Accueil                                        |
| `/about`                             | Public         | À propos                                       |
| `/register`                          | Public         | Inscription                                    |
| `/login`                             | Public         | Connexion                                      |
| `/forgot-password`                   | Public         | Demande de réinitialisation du mot de passe    |
| `/reset-password/:token`             | Public         | Réinitialisation avec le token reçu par e-mail |
| `/dashboard`                         | Connecté       | Tableau de bord                                |
| `/dashboard/game`                    | Connecté       | Mini-aventure Isekai                           |
| `/dashboard/game/bestiary`           | Connecté       | Bestiaire des monstres                         |
| `/dashboard/game/bestiary/:id`       | Connecté       | Fiche d'un monstre                             |
| `/dashboard/game/dungeons/:id`       | Connecté       | Détail d'un donjon                             |
| `/dashboard/profile`                 | Connecté       | Profil                                         |
| `/dashboard/profile/update_profile`  | Connecté       | Modification du profil                         |
| `/dashboard/profile/update_password` | Connecté       | Modification du mot de passe                   |
| `/dashboard/admin/home`              | Administrateur | Tableau de bord d'administration               |
| `/dashboard/admin/users`             | Administrateur | Gestion des utilisateurs                       |
| `/dashboard/admin/users/:id`          | Administrateur | Détail d'un utilisateur                        |
| `/dashboard/admin/dungeons`          | Administrateur | Gestion des donjons                            |
| `/dashboard/admin/dungeons/:id`      | Administrateur | Détail d'un donjon                             |
| `/dashboard/admin/add_dungeon`       | Administrateur | Création d'un donjon                           |
| `/dashboard/admin/update/:id`        | Administrateur | Modification d'un donjon                       |
| `/dashboard/admin/dungeons/:id/manage` | Administrateur | Gestion des monstres d'un donjon             |
| `/dashboard/admin/dungeons/:id/add-monster` | Administrateur | Ajout d'un monstre à un donjon             |
| `/dashboard/admin/monsters`          | Administrateur | Gestion des monstres                           |
| `/dashboard/admin/monsters/:id`      | Administrateur | Détail d'un monstre                            |
| `/dashboard/admin/monsters/:id/manage` | Administrateur | Gestion des butins du monstre                 |
| `/dashboard/admin/monsters/:id/add-loot` | Administrateur | Ajout des butins d'un monstre               |
| `/dashboard/admin/add_monster`       | Administrateur | Création d'un monstre                          |
| `/dashboard/admin/update_monster/:id` | Administrateur | Modification d'un monstre                    |
| `/dashboard/admin/loots`             | Administrateur | Gestion des loots                              |
| `/dashboard/admin/loots/:id`         | Administrateur | Détail d'un loot                               |
| `/dashboard/admin/add_loot`          | Administrateur | Création d'un loot                             |
| `/dashboard/admin/update_loot/:id`  | Administrateur | Modification d'un loot                         |
| `/dashboard/admin/loot`              | Administrateur | Ancienne URL de la gestion des loots           |
| `/:pathMatch(.*)*` (autres URL)      | Public         | Page introuvable                               |

Sans authentification, une navigation vers une page protégée redirige vers `/login`. Un utilisateur non administrateur redirigé depuis une page d'administration retourne vers `/dashboard`.

## 🗄️ Base de données et migrations

La base de données utilise MySQL. Knex exécute les migrations du dossier `backend/src/database/migrations` avec `npm run migrate` depuis `backend/`.

### 👤 `users`

Cette table est créée par la migration `20260906110000_create_users.js` et contient les comptes, les informations de profil et les attributs du personnage.

| Colonne      | Rôle                                                                  |
|--------------|-----------------------------------------------------------------------|
| `id`         | Identifiant auto-incrémenté du compte                                 |
| `lastname`   | Nom de l'utilisateur et nom utilisé pour le jeu                       |
| `firstname`  | Prénom de l'utilisateur                                               |
| `email`      | Adresse unique utilisée pour la connexion                             |
| `password`   | Mot de passe haché avec bcrypt                                        |
| `age`        | Âge du personnage                                                     |
| `story`      | Histoire du personnage                                                |
| `gender`     | Genre du personnage                                                   |
| `weapon`     | Arme choisie par l'utilisateur à son inscription                      |
| `class`      | Classe du personnage choisie par l'utilisateur à son inscription      |
| `role`       | Rôle du compte (`user` par défaut)                                    |
| `created_at` | Date de création, initialisée à l'heure courante                      |
| `updated_at` | Date de dernière modification, actualisée lors d'un changement        |

### 🔑 `password_reset_tokens`

Créée par la migration `20260927182000_create_password_reset_tokens.js`, cette table stocke les jetons temporaires de réinitialisation sous forme de hash, jamais le jeton en clair.

| Colonne      | Définition                                                                                |
|--------------|-------------------------------------------------------------------------------------------|
| `id`         | Entier auto-incrémenté, clé primaire                                                      |
| `user_id`    | Identifiant du compte associé ; obligatoire, indexé et supprimé en cascade avec le compte |
| `token_hash` | Hash du jeton (chaîne de 255 caractères), obligatoire et indexé                           |
| `expires_at` | Date d'expiration, obligatoire                                                            |
| `created_at` | Date de création, obligatoire, initialisée à l'heure courante                             |

Le hash du jeton et la date d'expiration servent à retrouver un jeton encore valide. Après une réinitialisation réussie, le jeton est supprimé.

### 🎮 `user_game_progress`

Créée par la migration `20261007220000_create_user_game_progress.js`, cette table conserve la progression de jeu de chaque compte.

| Colonne      | Définition                                                                                                |
|--------------|-----------------------------------------------------------------------------------------------------------|
| `user_id`    | Entier obligatoire, clé primaire et clé étrangère vers `users.id` ; suppression en cascade avec le compte |
| `level`      | Niveau (entier non signé, obligatoire, valeur par défaut `1`)                                             |
| `experience` | Expérience (entier non signé, obligatoire, valeur par défaut `0`)                                         |
| `gold`       | Or (entier non signé, obligatoire, valeur par défaut `0`)                                                 |
| `max_health` | Points de vie maximum permanents (entier non signé, définis selon la classe)                             |
| `attack`     | Attaque (entier non signé, valeur par défaut `10`)                                                         |
| `defense`    | Défense (entier non signé, valeur par défaut `5`)                                                          |
| `intro_seen` | Introduction vue (booléen obligatoire, valeur par défaut `false`)                                         |

La migration `20261007220000_create_user_game_progress.js` crée la progression et ses statistiques de combat, avec les PV initiaux calculés selon la classe des comptes déjà présents. La migration `20261031234000_create_user_inventory.js` crée la table d'inventaire dédiée. `max_health` représente les PV permanents du personnage : sa valeur initiale dépend de sa classe et peut ensuite augmenter avec des objets. Les valeurs de départ actuelles (Guerrier 120, Tank 140, Archer 90, Mage 80, Voleur 90, Invocateur 85, Soigneur 100, Nain 130, Fermier 110) sont des bases de jeu modifiables. Changer de classe ajuste les PV de base en conservant les bonus permanents déjà obtenus. Les PV actuels d'un combat de donjon seront temporaires et ne sont pas stockés dans cette progression. Lors d'une nouvelle inscription, le compte et sa progression initiale sont créés dans une même transaction. Le profil récupère ces données via `GET /game-progress`.

### 🎒 `user_inventory`

Cette table relie les comptes aux objets définis dans `loots`. Sa clé primaire (`user_id`, `loot_id`) empêche de dupliquer une ligne pour le même objet ; `quantity` indique le nombre d'objets possédés. La suppression d'un compte ou d'un objet supprime les lignes d'inventaire correspondantes.

### 🏰 `dungeons`

Créée avec son schéma complet par la migration `20261011225500_create_dungeons.js`, cette table contient les donjons disponibles. Les données de départ sont dans le seed `001_dungeons.js`.

| Colonne          | Définition                                                       |
|------------------|------------------------------------------------------------------|
| `id`             | Identifiant textuel du donjon, clé primaire                     |
| `name`           | Nom affiché du donjon, obligatoire                               |
| `required_level` | Niveau requis, entier non signé et obligatoire                   |
| `gold_min`       | Récompense minimale en or, entier non signé, `0` par défaut     |
| `gold_max`       | Récompense maximale en or, entier non signé, `0` par défaut     |
| `description`    | Description du donjon, obligatoire                               |
| `image_url`      | URL de l'image du donjon, nullable                                |
| `is_active`      | Disponibilité du donjon, booléen obligatoire, `false` par défaut |
| `created_at`     | Date de création, initialisée à l'heure courante                 |
| `updated_at`     | Date de dernière modification, actualisée lors d'un changement   |

### 🗺️ `user_dungeons`

Créée par la migration `20261011230000_create_user_dungeons.js`, cette table associe les utilisateurs aux donjons et suit leur exploration.

| Colonne           | Définition                                                  |
|-------------------|-------------------------------------------------------------|
| `user_id`         | Identifiant de l'utilisateur, clé étrangère vers `users.id` |
| `dungeon_id`      | Identifiant du donjon, clé étrangère vers `dungeons.id`     |
| `runs_count`      | Nombre d'explorations, entier non signé, `0` par défaut     |
| `explored`        | Donjon exploré ou non, `false` par défaut                   |
| `last_entered_at` | Date de dernière entrée, nullable                           |

La clé primaire est composée de `user_id` et `dungeon_id`. La suppression d'un utilisateur ou d'un donjon supprime en cascade les associations correspondantes.

### 👾 `monsters`

Créée par `20261031231000_create_monsters.js`, cette table contient les fiches permanentes des monstres. Le seed `001_monsters.js` fournit les monstres de départ.

| Colonne             | Définition                                                       |
|---------------------|------------------------------------------------------------------|
| `id`                | Identifiant numérique auto-incrémenté, clé primaire             |
| `slug`              | Identifiant texte stable et unique, utilisé notamment dans seeds |
| `name`              | Nom affiché du monstre                                           |
| `description`       | Description du monstre                                           |
| `image_url`         | URL de l'image, nullable                                         |
| `max_health`        | Points de vie maximum du modèle de monstre                       |
| `attack`            | Valeur d'attaque                                                 |
| `defense`           | Valeur de défense                                                |
| `experience_reward` | Expérience accordée si le monstre est vaincu                     |
| `is_available`      | Disponibilité en jeu, booléen obligatoire, `false` par défaut    |
| `created_at`        | Date de création, initialisée à l'heure courante                  |
| `updated_at`        | Date de dernière modification                                     |

Les PV actuels sont temporaires à un combat et ne sont pas stockés sur cette fiche. Un monstre est créé indisponible et doit avoir au moins un butin pour pouvoir être rendu disponible. La colonne de disponibilité est définie dans la migration de création `20261031231000_create_monsters.js` ; le seed `003_monster_loots.js` rend disponibles les monstres qui reçoivent des butins.

### 🎁 `loots`

Créée par `20261031231500_create_loots.js`, cette table décrit les objets réutilisables du jeu. Le seed `001_loots.js` fournit les objets de départ.

| Colonne       | Définition                                           |
|---------------|------------------------------------------------------|
| `id`          | Identifiant numérique auto-incrémenté, clé primaire |
| `slug`        | Identifiant texte stable et unique                   |
| `name`        | Nom affiché de l'objet                               |
| `description` | Description de l'objet                               |
| `image_url`   | URL de l'image, nullable                             |
| `created_at`  | Date de création, initialisée à l'heure courante     |
| `updated_at`  | Date de dernière modification                        |

### 🔗 `dungeon_monsters`

Créée par `20261031233000_create_dungeon_monsters.js`, cette table associe les monstres aux donjons. Le seed `002_dungeon_monsters.js` utilise le slug des monstres pour retrouver leurs IDs numériques et définir leur ordre d'apparition.

| Colonne      | Définition                                   |
|--------------|----------------------------------------------|
| `dungeon_id` | Clé étrangère vers `dungeons.id`             |
| `monster_id` | Clé étrangère vers `monsters.id`             |
| `position`   | Ordre d'apparition du monstre dans le donjon |

La clé primaire composée de `dungeon_id` et `position` garantit une position unique par donjon. La suppression d'un donjon ou d'un monstre supprime ses associations.

### 🎲 `monster_loots`

Créée par `20261031232000_create_monster_loots.js`, cette table associe les monstres aux objets qu'ils peuvent laisser. Le seed `003_monster_loots.js` définit les butins de départ. Chaque association est un tirage indépendant : plusieurs objets peuvent donc tomber pour le même monstre.

| Colonne        | Définition                                           |
|----------------|------------------------------------------------------|
| `monster_id`   | Clé étrangère vers `monsters.id`                     |
| `loot_id`      | Clé étrangère vers `loots.id`                        |
| `drop_chance`  | Chance de drop en pourcentage (convention de `0` à `100`), `100` par défaut |
| `quantity_min` | Quantité minimale, `1` par défaut                    |
| `quantity_max` | Quantité maximale, `1` par défaut                    |

La clé primaire est composée de `monster_id` et `loot_id`. La suppression d'un monstre ou d'un loot supprime ses associations.

### 📦 `user_inventory`

Créée par `20261031234000_create_user_inventory.js`, cette table associe les comptes aux objets possédés. Sa clé primaire (`user_id`, `loot_id`) empêche plusieurs lignes pour un même objet et utilisateur ; `quantity` indique la quantité. La suppression du compte ou de l'objet supprime l'association.

### 🔗 Relations

- Un compte `users` possède sa progression `user_game_progress`, identifiée par le même `user_id`.
- Un compte peut être associé à des jetons `password_reset_tokens`.
- Les comptes et les donjons sont associés via `user_dungeons`.
- `dungeon_monsters` relie les donjons aux monstres et conserve leur ordre d'apparition.
- `monster_loots` relie les monstres aux loots avec leurs chances et quantités de drop.
- `user_inventory` relie les utilisateurs aux loots qu'ils possèdent.
- La suppression d'un compte supprime en cascade ses lignes de progression, son inventaire, ses jetons de réinitialisation et ses associations de donjons.

Les seeds Knex sont configurés dans `backend/knexfile.js` et se lancent avec `npm run seed` depuis `backend`, après les migrations. Ils utilisent des clés de conflit pour pouvoir être rejoués sans créer de doublons. Les routes CRUD des monstres et des loots sont disponibles pour les utilisateurs connectés (lecture) et les administrateurs (écriture). Les routes de combat et de récompenses restent à implémenter.
