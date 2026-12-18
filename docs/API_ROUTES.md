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

| Méthode  | Route                          | Description                                                                              |
|----------|--------------------------------|------------------------------------------------------------------------------------------|
| `GET`    | `/me`                          | Récupérer son profil                                                                     |
| `PATCH`  | `/me/update`                   | Modifier les informations de son profil                                                  |
| `PATCH`  | `/me/password`                 | Modifier son mot de passe                                                                |
| `DELETE` | `/me/delete`                   | Supprimer son compte                                                                     |
| `GET`    | `/me/inventory`                | Récupérer son inventaire                                                                 |
| `GET`    | `/me/inventory/:itemId`        | Récupérer un objet de son inventaire                                                     |
| `POST`   | `/me/inventory/:itemId/sell`   | Vendre une quantité possédée (reçoit la moitié du prix de vente par unité en pièce d'or) |
| `PATCH`  | `/me/inventory/:itemId`        | Retirer une quantité sans récompense                                                     |
| `DELETE` | `/me/inventory/:itemId`        | Supprimer un objet de son inventaire                                                     |
| `GET`    | `/me/user-dungeons`            | Récupérer les statistiques de ses donjons                                                |
| `GET`    | `/me/user-dungeons/:dungeonId` | Récupérer ses statistiques pour un donjon                                                |

L'ajout d'objets à l'inventaire n'est pas exposé par une route publique : les objets sont ajoutés par le backend lors de la résolution d'un combat. La vente vérifie et retire la quantité possédée, puis crédite l'or dans une même transaction.
La route de statistiques par donjon renvoie `data: null` si le joueur n'a pas encore terminé de combat dans ce donjon. Les statistiques sont créées au démarrage du combat et mises à jour par le serveur avec le résultat du combat, dans la même transaction.

### 🎮 Progression du jeu

Toutes ces routes nécessitent un JWT valide. La progression est propre à l'utilisateur connecté : son identifiant est extrait du token et n'est pas fourni dans l'URL.

| Méthode | Route                                        | Description                                                                                        |
|---------|----------------------------------------------|----------------------------------------------------------------------------------------------------|
| `GET`   | `/game-progress`                             | Récupérer sa progression, l'état de l'introduction et l'identifiant du donjon en cours (ou `null`) |
| `PATCH` | `/game-progress/intro-seen`                  | Enregistrer que l'introduction de l'aventure a été vue                                             |
| `POST`  | `/game-progress/dungeons/:id/combat`         | Démarrer ou reprendre le combat actif d'un donjon                                                  |
| `POST`  | `/game-progress/dungeons/:id/combat/actions` | Envoyer une action (`attack`, `defend`, `potion` ou `skill`) pour le tour courant                  |

Le serveur conserve l'état du combat et calcule les dégâts, l'expérience, les butins et l'or. Les actions acceptent uniquement le type d'action et le numéro de tour attendu; les valeurs de récompense ne sont jamais fournies par le client. Pour chaque monstre vaincu, un événement système récapitule l'expérience gagnée et les objets obtenus, ou l'absence de butin; il inclut `experience_reward` afin que l'interface mette à jour l'expérience au moment où la récompense est affichée. Les apparitions, les récompenses et les résultats de victoire ou de défaite sont des événements système distincts des actions du joueur et du monstre. Une potion soigne jusqu'à 50 % des PV maximum, ne peut être utilisée qu'une fois par combat et consomme le tour du joueur, après quoi le monstre joue. La compétence inflige deux fois la puissance d'attaque normale, peut être utilisée une seule fois par combat et consomme également le tour du joueur; le monstre ne riposte que s'il survit à l'attaque. Un combat actif est repris après rechargement; tenter d'ouvrir un autre donjon ou de changer de classe pendant le combat est refusé. Une nouvelle partie ne peut être récompensée qu'après la résolution côté serveur de tous les monstres du donjon.

### 🏰 Donjons

Toutes ces routes nécessitent un JWT valide. Les routes d'administration nécessitent également le rôle `admin`.

| Méthode  | Route                              | Accès          | Description                                                                     |
|----------|------------------------------------|----------------|---------------------------------------------------------------------------------|
| `GET`    | `/dungeons`                        | Connecté       | Récupérer les donjons actifs, triés par niveau requis puis par nom              |
| `GET`    | `/dungeons/:id`                    | Connecté       | Récupérer un donjon actif par son identifiant                                   |
| `GET`    | `/dungeons/:id/monsters`           | Connecté       | Récupérer les monstres disponibles d'un donjon actif et leur position           |
| `GET`    | `/dungeons/admin`                  | Administrateur | Récupérer tous les donjons, actifs ou non                                       |
| `GET`    | `/dungeons/admin/:id`              | Administrateur | Récupérer un donjon par son identifiant, y compris s'il est désactivé           |
| `GET`    | `/dungeons/admin/:id/monsters`     | Administrateur | Récupérer les monstres associés, même si le donjon est désactivé                |
| `POST`   | `/dungeons`                        | Administrateur | Créer un donjon désactivé avec une image dans une requête `multipart/form-data` |
| `POST`   | `/dungeons/:id/monsters`           | Administrateur | Ajouter un ou plusieurs monstres à la fin de la liste d'un donjon               |
| `DELETE` | `/dungeons/:id/monsters/:position` | Administrateur | Retirer une association monstre-donjon et réajuster les positions               |
| `PATCH`  | `/dungeons/:id/monsters/:position` | Administrateur | Déplacer un monstre vers une autre position du donjon                           |
| `PATCH`  | `/dungeons/:id`                    | Administrateur | Modifier les champs du donjon et éventuellement remplacer son image             |
| `DELETE` | `/dungeons/:id`                    | Administrateur | Supprimer définitivement un donjon et les historiques qui lui sont associés     |

Les réponses des routes de donjons incluent les champs `image_url`, `gold_min` et `gold_max`. Les identifiants de donjon utilisent des minuscules, des chiffres et des tirets bas (`_`). La création attend les champs `id`, `name`, `required_level`, `gold_min`, `gold_max`, `description` et le fichier obligatoire `image` (JPEG, PNG ou WebP, 5 Mo maximum), envoyés en `multipart/form-data`; le nouveau donjon est toujours créé désactivé. Les bornes d'or sont des entiers non signés, facultatifs côté API (valeur par défaut `0`) et la borne minimale ne peut pas dépasser la borne maximale. L'image est enregistrée par le backend et son URL est associée au donjon créé. Une mise à jour `PATCH` accepte un ou plusieurs champs parmi `name`, `required_level`, `gold_min`, `gold_max`, `description`, `image_url` et `is_active`; un donjon ne peut pas être activé tant qu'il ne contient aucun monstre disponible. Pour remplacer l'image, envoyer le fichier `image` dans une requête `multipart/form-data`. Si aucun fichier n'est envoyé, l'image actuelle est conservée. Si le fichier sélectionné est strictement identique octet par octet à l'image actuelle, le fichier existant est conservé. Lorsqu'une image gérée localement est remplacée avec succès, l'ancien fichier est supprimé du serveur. La suppression définitive d'un donjon supprime aussi son image si elle est stockée localement par l'application; les images externes ne sont pas supprimées.

L'ajout attend un corps JSON contenant `monster_ids`, un tableau d'identifiants numériques. Seuls les monstres disponibles peuvent être associés. Les associations sont enregistrées ensemble dans une transaction et reçoivent les positions suivantes du donjon, dans l'ordre du tableau. Une liste vide ou contenant des identifiants en double est refusée.

La suppression cible la position de l'association dans le donjon afin de ne pas supprimer la fiche globale du monstre. Les positions suivantes sont compactées; si le dernier monstre disponible est retiré, le donjon est automatiquement désactivé. Les routes publiques des donjons masquent aussi tout monstre indisponible et les donjons qui n'ont aucun monstre disponible.

La modification de position attend un corps JSON contenant `new_position` entre `1` et le nombre actuel de monstres. Le monstre est déplacé à cette place et les autres associations sont décalées dans une transaction.

### 🖼️ Images des donjons

| Méthode | Route                        | Accès          | Description                                                        |
|---------|------------------------------|----------------|--------------------------------------------------------------------|
| `GET`   | `/images/dungeons/:filename` | Public         | Consulter une image de donjon enregistrée par le backend           |

La création et la modification d'un donjon téléversent l'image directement via le champ fichier `image` de leurs routes respectives. Les fichiers sont stockés dans `backend/uploads/images/dungeons/`; le serveur les expose publiquement sous `/images/dungeons/`. En production, ce dossier doit être conservé sur un stockage persistant pour éviter la perte des images après un redémarrage ou un redéploiement.

### 👾 Monstres

Toutes ces routes nécessitent un JWT valide. Les routes de création, modification et suppression nécessitent également le rôle `admin`.

| Méthode  | Route                         | Accès          | Description                                                                             |
|----------|-------------------------------|----------------|-----------------------------------------------------------------------------------------|
| `GET`    | `/monsters`                   | Connecté       | Récupérer les monstres disponibles dans le jeu                                          |
| `GET`    | `/monsters/admin`             | Administrateur | Récupérer tous les monstres, disponibles ou non                                         |
| `GET`    | `/monsters/admin/:id`         | Administrateur | Récupérer un monstre, même s'il est indisponible                                        |
| `GET`    | `/monsters/admin/:id/loots`   | Administrateur | Récupérer les butins associés, même si le monstre est indisponible                      |
| `GET`    | `/monsters/:id`               | Connecté       | Récupérer un monstre par son identifiant numérique                                      |
| `GET`    | `/monsters/:id/loots`         | Connecté       | Récupérer le monstre, ses loots, chances de drop et quantités                           |
| `POST`   | `/monsters`                   | Administrateur | Créer un monstre indisponible avec une image obligatoire                                |
| `POST`   | `/monsters/:id/loots`         | Administrateur | Associer plusieurs butins avec chances et quantités                                     |
| `PATCH`  | `/monsters/:id/loots/:lootId` | Administrateur | Modifier une association butin-monstre                                                  |
| `DELETE` | `/monsters/:id/loots/:lootId` | Administrateur | Retirer une association; sans butin le monstre et les donjons concernés sont désactivés |
| `PATCH`  | `/monsters/:id`               | Administrateur | Modifier les informations et la disponibilité du monstre                                |
| `DELETE` | `/monsters/:id`               | Administrateur | Supprimer définitivement un monstre et désactiver les donjons devenus vides             |

La création attend `slug`, `name`, `description`, `health`, `max_health`, `attack`, `defense` et `experience_reward` (entier positif ou nul), ainsi que le fichier `image` obligatoire en `multipart/form-data` (JPEG, PNG ou WebP, 5 Mo maximum). Le monstre est créé indisponible. Pour le rendre disponible dans le bestiaire et les rencontres de donjons, associez-lui au moins un butin puis envoyez `is_available: true` avec une mise à jour `PATCH`. Retirer son dernier butin le rend automatiquement indisponible; les donjons qui n'ont alors plus aucun monstre disponible sont désactivés. Rendre un monstre indisponible via `PATCH` applique la même règle. La suppression d'un monstre supprime ses associations aux donjons; les donjons qui n'ont alors plus aucun monstre disponible sont désactivés et les positions restantes sont compactées. Une mise à jour `PATCH` peut également recevoir le fichier `image` pour remplacer l'image actuelle. Les images téléversées sont stockées dans `backend/uploads/images/monsters/` et servies publiquement sous `/images/monsters/`.

L'ajout de butins attend un corps JSON `loots` contenant un ou plusieurs objets avec `loot_id`, `drop_chance` (de 0 à 100), `quantity_min` et `quantity_max`. La quantité minimale ne peut pas dépasser la quantité maximale. Les monstres indisponibles ne sont pas retournés par les routes publiques; les donjons visibles dans le jeu doivent également contenir au moins un monstre disponible.

| Méthode | Route                        | Accès  | Description                                              |
|---------|------------------------------|--------|----------------------------------------------------------|
| `GET`   | `/images/monsters/:filename` | Public | Consulter une image de monstre téléversée par le backend |

### 🎁 Objets

Toutes ces routes nécessitent un JWT valide. Les routes de création, modification et suppression nécessitent également le rôle `admin`.

| Méthode  | Route        | Accès          | Description                                                        |
|----------|--------------|----------------|--------------------------------------------------------------------|
| `GET`    | `/items`     | Connecté       | Récupérer tous les objets                                          |
| `GET`    | `/items/:id` | Connecté       | Récupérer un objet par son identifiant numérique                   |
| `POST`   | `/items`     | Administrateur | Créer un objet avec son type, son prix de vente et une image obligatoire |
| `PATCH`  | `/items/:id` | Administrateur | Modifier les informations d'un objet et éventuellement son image |
| `DELETE` | `/items/:id` | Administrateur | Supprimer définitivement un objet et ses associations              |

La création accepte les champs `slug`, `name`, `type`, `sell_price` et `description`, ainsi qu'un fichier `image` obligatoire en `multipart/form-data` (JPEG, PNG ou WebP, 5 Mo maximum). Le prix de vente est un entier compris entre 0 et 4 294 967 295. Une mise à jour `PATCH` accepte un ou plusieurs de ces champs, une URL `image_url` ou un fichier `image` facultatif pour remplacer l'image. Les images téléversées sont stockées dans `backend/uploads/images/items/` et servies publiquement sous `/images/items/`. La suppression définitive retire également l'objet des inventaires des joueurs et des associations; les monstres qui n'ont alors plus aucun objet de butin sont automatiquement rendus indisponibles, ainsi que les donjons qui n'ont plus de monstre disponible.

| Méthode | Route                     | Accès  | Description                                           |
|---------|---------------------------|--------|-------------------------------------------------------|
| `GET`   | `/images/items/:filename` | Public | Consulter une image d'objet téléversée par le backend |

### 🛒 Magasin du jeu

Toutes ces routes nécessitent un JWT valide. La liste publique du magasin ne contient que les objets disponibles; la route d'administration, réservée au rôle `admin`, inclut également les objets indisponibles.

| Méthode   | Route                           | Accès          | Description                                                         |
|-----------|---------------------------------|----------------|---------------------------------------------------------------------|
| `GET`     | `/shop-inventory`               | Connecté       | Récupérer les objets disponibles du magasin                         |
| `GET`     | `/shop-inventory/:itemId`       | Connecté       | Récupérer un objet disponible du magasin par identifiant            |
| `GET`     | `/shop-inventory/admin`         | Administrateur | Récupérer tous les objets du magasin, disponibles ou non            |
| `GET`     | `/shop-inventory/admin/:itemId` | Administrateur | Récupérer un objet du magasin, même s'il est indisponible           |
| `POST`    | `/shop-inventory`               | Administrateur | Ajouter un objet existant au magasin                                |
| `PATCH`   | `/shop-inventory/:itemId`       | Administrateur | Modifier le prix et/ou la disponibilité d'un objet du magasin       |
| `DELETE`  | `/shop-inventory/:itemId`       | Administrateur | Retirer un objet du magasin sans supprimer l'objet du jeu           |
| `PATCH`   | `/shop-inventory/buy/:itemId`   | Connecté       | Acheter une quantité d'un objet disponible avec l'or du joueur      |

L'achat accepte un corps JSON `{ "quantity": 1 }`, où `quantity` est un entier entre 1 et 4 294 967 295. Le serveur vérifie dans une transaction que l'offre est toujours disponible, que le joueur possède assez d'or et que la pile d'inventaire ne dépassera pas sa limite; il débite l'or et ajoute les objets ensemble ou n'applique aucune modification.

## Routes frontend

Le routeur Vue associe les URL ci-dessous aux pages de l'application. Les pages de l'espace personnel, dont le mini-jeu, sont réservées aux utilisateurs connectés. Les pages d'administration vérifient en plus le rôle `admin`.

| URL frontend                                | Accès          | Page                                           |
|---------------------------------------------|----------------|------------------------------------------------|
| `/`                                         | Public         | Accueil                                        |
| `/about`                                    | Public         | À propos                                       |
| `/register`                                 | Public         | Inscription                                    |
| `/login`                                    | Public         | Connexion                                      |
| `/forgot-password`                          | Public         | Demande de réinitialisation du mot de passe    |
| `/reset-password/:token`                    | Public         | Réinitialisation avec le token reçu par e-mail |
| `/dashboard`                                | Connecté       | Tableau de bord                                |
| `/dashboard/game`                           | Connecté       | Mini-aventure Isekai                           |
| `/dashboard/game/bestiary`                  | Connecté       | Bestiaire des monstres                         |
| `/dashboard/game/inventory`                 | Connecté       | Inventaire du joueur                           |
| `/dashboard/game/shop`                      | Connecté       | Magasin du jeu                                 |
| `/dashboard/game/bestiary/:id`              | Connecté       | Fiche d'un monstre                             |
| `/dashboard/game/dungeons/:id`              | Connecté       | Détail d'un donjon                             |
| `/dashboard/game/dungeons/:id/play`         | Connecté       | Combat dans le donjon                          |
| `/dashboard/profile`                        | Connecté       | Profil                                         |
| `/dashboard/profile/update_profile`         | Connecté       | Modification du profil                         |
| `/dashboard/profile/update_password`        | Connecté       | Modification du mot de passe                   |
| `/dashboard/admin/home`                     | Administrateur | Tableau de bord d'administration               |
| `/dashboard/admin/users`                    | Administrateur | Gestion des utilisateurs                       |
| `/dashboard/admin/users/:id`                | Administrateur | Détail d'un utilisateur                        |
| `/dashboard/admin/dungeons`                 | Administrateur | Gestion des donjons                            |
| `/dashboard/admin/dungeons/:id`             | Administrateur | Détail d'un donjon                             |
| `/dashboard/admin/add_dungeon`              | Administrateur | Création d'un donjon                           |
| `/dashboard/admin/update/:id`               | Administrateur | Modification d'un donjon                       |
| `/dashboard/admin/dungeons/:id/manage`      | Administrateur | Gestion des monstres d'un donjon               |
| `/dashboard/admin/dungeons/:id/add-monster` | Administrateur | Ajout d'un monstre à un donjon                 |
| `/dashboard/admin/monsters`                 | Administrateur | Gestion des monstres                           |
| `/dashboard/admin/monsters/:id`             | Administrateur | Détail d'un monstre                            |
| `/dashboard/admin/monsters/:id/manage`      | Administrateur | Gestion des butins du monstre                  |
| `/dashboard/admin/monsters/:id/add-loot`    | Administrateur | Ajout des butins d'un monstre                  |
| `/dashboard/admin/add_monster`              | Administrateur | Création d'un monstre                          |
| `/dashboard/admin/update_monster/:id`       | Administrateur | Modification d'un monstre                      |
| `/dashboard/admin/items`                    | Administrateur | Gestion des objets                             |
| `/dashboard/admin/items/:id`                | Administrateur | Détail d'un objet                              |
| `/dashboard/admin/add_item`                 | Administrateur | Création d'un objet                            |
| `/dashboard/admin/update_item/:id`          | Administrateur | Modification d'un objet                        |
| `/dashboard/admin/item`                     | Administrateur | Ancienne URL de la liste des objets            |
| `/dashboard/admin/game-shop`                | Administrateur | Gestion du magasin du jeu                      |
| `/dashboard/admin/game-shop/:item_id`       | Administrateur | Détail d'un objet du magasin                   |
| `/dashboard/admin/game-shop/add_item`       | Administrateur | Ajout d'un objet au magasin                    |
| `/:pathMatch(.*)*` (autres URL)             | Public         | Page introuvable                               |

Sans authentification, une navigation vers une page protégée redirige vers `/login`. Un utilisateur non administrateur redirigé depuis une page d'administration retourne vers `/dashboard`.

Depuis la modale d'accueil, le choix « aventurier aguerri » vérifie la session avec `GET /me` : une session valide mène au tableau de bord, tandis qu'un token invalide est supprimé et l'utilisateur est dirigé vers la connexion. Une erreur réseau ou serveur est affichée sans effacer la session.

Les listes d'administration des utilisateurs, donjons, monstres et objets restaurent leur position de défilement après un retour depuis une fiche, un écran de gestion associé ou une page de modification. Pendant un combat, la modale de victoire ou de défaite apparaît 1,5 seconde après l'animation des derniers événements.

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

| Colonne                  | Définition                                                                                                |
|--------------------------|-----------------------------------------------------------------------------------------------------------|
| `user_id`                | Entier obligatoire, clé primaire et clé étrangère vers `users.id` ; suppression en cascade avec le compte |
| `level`                  | Niveau (entier non signé, obligatoire, valeur par défaut `1`)                                             |
| `experience`             | Expérience (entier non signé, obligatoire, valeur par défaut `0`)                                         |
| `experiences_next_level` | Expérience total pour passer le prochain niveau (entier non signé)                                        |
| `gold`                   | Or (entier non signé, obligatoire, valeur par défaut `0`)                                                 |
| `health`                 | Points de vie actuelle pendant le jeu (entier non signé)                                                  |
| `max_health`             | Points de vie maximum permanents (entier non signé, définis selon la classe)                              |
| `attack`                 | Attaque (entier non signé, valeur par défaut `10`)                                                        |
| `defense`                | Défense (entier non signé, valeur par défaut `5`)                                                         |
| `intro_seen`             | Introduction vue (booléen obligatoire, valeur par défaut `false`)                                         |

La migration `20261007220000_create_user_game_progress.js` crée la progression et ses statistiques de combat, avec les PV initiaux calculés selon la classe des comptes déjà présents. `health` contient les PV actuels et `max_health` les PV maximum. Les PV sont mis à jour par le backend à chaque action de combat; la guérison a lieu à la fin d'une victoire ou d'une défaite. Lors d'une nouvelle inscription, le compte et sa progression initiale sont créés dans une même transaction. Le profil récupère ces données via `GET /game-progress`.

### ⚔️ `user_dungeon_combat`

Créée par `20261203170000_create_user_dungeon_combat.js`, cette table conserve l'unique combat actif d'un utilisateur, notamment les indicateurs d'utilisation de la potion et de la compétence. Elle garde aussi le donjon, les statistiques figées des monstres, les PV et défenses de combat, le tour courant ainsi que l'historique et les butins déjà obtenus. Les mises à jour de progression, d'inventaire et de combat sont effectuées ensemble dans une transaction afin qu'une répétition de requête ne crédite pas deux fois la même action.

| Colonne           | Définition                                                                                          |
|-------------------|-----------------------------------------------------------------------------------------------------|
| `user_id`         | Identifiant de l'utilisateur, clé étrangère vers `users.id`                                         |
| `dungeon_id`      | Identifiant du donjon, clé étrangère vers `dungeons.id`                                             |
| `monsters`        | Liste des monstres dans le donjon actuel au format JSON                                             |
| `gold_min`        | Récompense minimale en or, entier non signé, `0` par défaut                                         |
| `gold_max`        | Récompense maximale en or, entier non signé, `0` par défaut                                         |
| `monster_index`   | Position actuelle du monstre durant le combat en cours                                              |
| `monster_health`  | Vie actuelle du monstre durant le combat en cours dans le donjon                                    |
| `player_health`   | Vie actuelle du joueur durant le combat en cours dans le donjon                                     |
| `monster_defense` | Défense en cours et actuelle du monstre durant le combat en cours dans le donjon                    |
| `player_defense`  | Défense en cours et actuelle du joueur durant le combat en cours dans le donjon                     |
| `turn`            | Tour actuel durant le combat en cours dans le donjon                                                |
| `combat_history`  | Liste des événements durant le combat en cours dans le donjon au format JSON                        |
| `loots_obtained`  | Liste des butins des monstres durant le combat en cours dans le donjon au format JSON               |
| `potion_used`     | Valeur booléenne indiquant si la potion a été utilisée durant le combat en cours dans le donjon     |
| `skill_used`      | Valeur booléenne indiquant si la compétence a été utilisée durant le combat en cours dans le donjon |
| `updated_at`      | Date de dernière modification durant le combat en cours dans le donjon                              |

### 🏰 `dungeons`

Créée avec son schéma complet par la migration `20261011225500_create_dungeons.js`, cette table contient les donjons disponibles. Les données de départ sont dans le seed `001_dungeons.js`.

| Colonne          | Définition                                                       |
|------------------|------------------------------------------------------------------|
| `id`             | Identifiant textuel du donjon, clé primaire                      |
| `name`           | Nom affiché du donjon, obligatoire                               |
| `required_level` | Niveau requis, entier non signé et obligatoire                   |
| `gold_min`       | Récompense minimale en or, entier non signé, `0` par défaut      |
| `gold_max`       | Récompense maximale en or, entier non signé, `0` par défaut      |
| `description`    | Description du donjon, obligatoire                               |
| `image_url`      | URL de l'image du donjon, nullable                               |
| `is_active`      | Disponibilité du donjon, booléen obligatoire, `false` par défaut |
| `created_at`     | Date de création, initialisée à l'heure courante                 |
| `updated_at`     | Date de dernière modification, actualisée lors d'un changement   |

### 🗺️ `user_dungeons`

Créée par la migration `20261011230000_create_user_dungeons.js`, cette table conserve les statistiques d'exploration de chaque joueur. Une ligne est créée au démarrage d'un combat; la fin du combat incrémente le compteur de victoire ou de défaite dans la même transaction que les autres changements de combat.

| Colonne                   | Définition                                                            |
|---------------------------|-----------------------------------------------------------------------|
| `user_id`                 | Identifiant de l'utilisateur, clé étrangère vers `users.id`           |
| `dungeon_id`              | Identifiant du donjon, clé étrangère vers `dungeons.id`               |
| `victory_count`           | Nombre de combats gagnés, entier non signé, `0` par défaut            |
| `defeat_count`            | Nombre de combats perdus, entier non signé, `0` par défaut            |
| `total_runs_count`        | Total généré par MySQL à partir des victoires et des défaites         |
| `explored`                | Indique si un combat dans ce donjon a été terminé, `false` par défaut |
| `last_entered_at`         | Date du dernier démarrage ou reprise du combat                        |

La clé primaire est composée de `user_id` et `dungeon_id`. La suppression d'un utilisateur ou d'un donjon supprime en cascade les associations correspondantes. Lorsqu'aucune ligne n'existe encore, la route de lecture renvoie `data: null`; l'interface affiche alors des compteurs à zéro.

### 👾 `monsters`

Créée par `20261031231000_create_monsters.js`, cette table contient les fiches permanentes des monstres. Le seed `001_monsters.js` fournit les monstres de départ.

| Colonne             | Définition                                                       |
|---------------------|------------------------------------------------------------------|
| `id`                | Identifiant numérique auto-incrémenté, clé primaire              |
| `slug`              | Identifiant texte stable et unique, utilisé notamment dans seeds |
| `name`              | Nom affiché du monstre                                           |
| `description`       | Description du monstre                                           |
| `image_url`         | URL de l'image, nullable                                         |
| `health`            | Points de vie actuelle du modèle de monstre                      |
| `max_health`        | Points de vie maximum du modèle de monstre                       |
| `attack`            | Valeur d'attaque                                                 |
| `defense`           | Valeur de défense                                                |
| `experience_reward` | Expérience accordée si le monstre est vaincu                     |
| `is_available`      | Disponibilité en jeu, booléen obligatoire, `false` par défaut    |
| `created_at`        | Date de création, initialisée à l'heure courante                 |
| `updated_at`        | Date de dernière modification                                    |

Les PV actuels sont temporaires à un combat et ne sont pas stockés sur cette fiche. Un monstre est créé indisponible et doit avoir au moins un butin pour pouvoir être rendu disponible. La colonne de disponibilité est définie dans la migration de création `20261031231000_create_monsters.js` ; le seed `002_monster_loots.js` rend disponibles les monstres qui reçoivent des butins.

### 🎁 `items`

Créée par `20261031231500_create_items.js`, cette table décrit les objets réutilisables du jeu. Le seed `001_items.js` fournit les objets de départ.

| Colonne       | Définition                                           |
|---------------|------------------------------------------------------|
| `id`          | Identifiant numérique auto-incrémenté, clé primaire  |
| `slug`        | Identifiant texte stable et unique                   |
| `name`        | Nom affiché de l'objet                               |
| `type`        | Type d'objet du jeu                                  |
| `sell_price`  | Prix de vente de l'objet                             |
| `description` | Description de l'objet                               |
| `image_url`   | URL de l'image, nullable                             |
| `created_at`  | Date de création, initialisée à l'heure courante     |
| `updated_at`  | Date de dernière modification                        |

### 🔗 `dungeon_monsters`

Créée par `20261031233000_create_dungeon_monsters.js`, cette table associe les monstres aux donjons. Le seed `003_dungeon_monsters.js` utilise le slug des monstres pour retrouver leurs IDs numériques et définir leur ordre d'apparition.

| Colonne      | Définition                                   |
|--------------|----------------------------------------------|
| `dungeon_id` | Clé étrangère vers `dungeons.id`             |
| `monster_id` | Clé étrangère vers `monsters.id`             |
| `position`   | Ordre d'apparition du monstre dans le donjon |

La clé primaire composée de `dungeon_id` et `position` garantit une position unique par donjon. La suppression d'un donjon ou d'un monstre supprime ses associations.

### 🎲 `monster_loots`

Créée par `20261031232000_create_monster_loots.js`, cette table associe les monstres aux objets qu'ils peuvent laisser. Le seed `002_monster_loots.js` définit les butins de départ. Chaque association est un tirage indépendant : plusieurs objets peuvent donc tomber pour le même monstre.

| Colonne        | Définition                                                                  |
|----------------|-----------------------------------------------------------------------------|
| `monster_id`   | Clé étrangère vers `monsters.id`                                            |
| `loot_id`      | Clé étrangère vers `items.id`                                               |
| `drop_chance`  | Chance de drop en pourcentage (convention de `0` à `100`), `100` par défaut |
| `quantity_min` | Quantité minimale, `1` par défaut                                           |
| `quantity_max` | Quantité maximale, `1` par défaut                                           |

La clé primaire est composée de `monster_id` et `loot_id`. La suppression d'un monstre ou d'un objet supprime ses associations.

### 📦 `user_inventory`

Créée par `20261031234000_create_user_inventory.js`, cette table associe les comptes aux objets possédés. La contrainte unique (`user_id`, `item_id`) empêche plusieurs lignes pour un même objet et utilisateur ; `quantity` indique la quantité. La suppression du compte supprime l'association en cascade. La clé étrangère vers `items` interdit la suppression directe d'un objet tant que des lignes d'inventaire existent ; la route de suppression d'objet retire ces lignes avant de supprimer l'objet.

| Colonne        | Définition                                                                  |
|----------------|-----------------------------------------------------------------------------|
| `id`           | Identifiant numérique auto-incrémenté, clé primaire                         |
| `user_id`      | Identifiant de l'utilisateur, clé étrangère vers `users.id`                 |
| `item_id`      | Clé étrangère vers `items.id`                                               |
| `quantity`     | Quantité de l'objet (items_id) possédé par le joueur                        |

### 🛒 `game_shop_inventory`

Créée par `20261207190000_create_game_shop.js`, cette table contient les objets proposés par le magasin du jeu. Elle comporte `item_id` (clé étrangère unique vers `items`, donc un seul tarif par objet), `price` (prix d'achat, entier non signé), `is_available` (`false` par défaut), ainsi que `created_at` et `updated_at`. La suppression d'un objet supprime son offre en cascade. Le seed `004_items_shop.js` ajoute les potions d'expérience (`potion_100xp`, `potion_500xp`, `potion_1000xp`) au magasin, au prix de vente défini dans le catalogue.

| Colonne        | Définition                                                                  |
|----------------|-----------------------------------------------------------------------------|
| `id`           | Identifiant numérique auto-incrémenté, clé primaire                         |
| `item_id`      | Clé étrangère vers `items.id`                                               |
| `price`        | Prix de l'objet (lié à sell_price mais qui peut être modifié)               |
| `is_available` | Disponibilité en jeu, booléen obligatoire, `false` par défaut               |
| `created_at`   | Date de création, initialisée à l'heure courante                            |
| `updated_at`   | Date de dernière modification                                               |

### 🔗 Relations entre les tables

- Un compte `users` possède sa progression `user_game_progress`, identifiée par le même `user_id`.
- Un compte peut être associé à des jetons `password_reset_tokens`.
- `user_dungeons` conserve les résultats des combats terminés par compte et donjon.
- `dungeon_monsters` relie les donjons aux monstres et conserve leur ordre d'apparition.
- `monster_loots` relie les monstres aux objets avec leurs chances et quantités de drop.
- `user_inventory` relie les utilisateurs aux objets qu'ils possèdent.
- `game_shop_inventory` relie le magasin aux objets vendus, avec leur prix et leur disponibilité.
- La suppression d'un compte supprime en cascade ses lignes de progression, son inventaire, ses jetons de réinitialisation et ses associations de donjons.

Les seeds Knex sont configurés dans `backend/knexfile.js` et se lancent avec `npm run seed` depuis `backend`, après les migrations. Ils utilisent des clés de conflit pour pouvoir être rejoués sans créer de doublons. Les routes CRUD des monstres et des objets sont disponibles pour les utilisateurs connectés (lecture) et les administrateurs (écriture). Les combats et leurs récompenses sont calculés côté serveur et enregistrés avec la progression dans une transaction.
