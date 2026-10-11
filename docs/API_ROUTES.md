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
| `GET`   | `/game-progress`            | Récupérer sa progression (niveau, expérience, or, inventaire et état de l'introduction) |
| `PATCH` | `/game-progress/intro-seen` | Enregistrer que l'introduction de l'aventure a été vue                                  |

Ces routes renvoient les données de progression de l'utilsateur, la seconde après mise à jour.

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
| `/dashboard/profile`                 | Connecté       | Profil                                         |
| `/dashboard/profile/update_profile`  | Connecté       | Modification du profil                         |
| `/dashboard/profile/update_password` | Connecté       | Modification du mot de passe                   |
| `/dashboard/admin/home`              | Administrateur | Tableau de bord d'administration               |
| `/dashboard/admin/users`             | Administrateur | Gestion des utilisateurs                       |
| `/:pathMatch(.*)*` (autres URL)      | Public         | Page introuvable                               |

Sans authentification, une navigation vers une page protégée redirige vers `/login`. Un utilisateur non administrateur redirigé depuis une page d'administration retourne vers `/dashboard`.

## 🗄️ Base de données et migrations

La base de données utilise MySQL. Knex exécute les migrations du dossier `backend/src/database/migrations` avec `npm run migrate` depuis `backend/`.

### 👤 `users`

Cette table contient les comptes, les informations de profil et les attributs du personnage. Le dépôt contient des migrations qui modifient la table existante, mais pas la migration initiale qui l'a créée. Les colonnes ci-dessous sont celles utilisées par le code actuel ; leurs types SQL et contraintes initiales ne peuvent donc pas tous être confirmés à partir du dépôt.

| Colonne      | Rôle                                                                                              |
|--------------|---------------------------------------------------------------------------------------------------|
| `id`         | Identifiant du compte, référencé par les tables de progression et de réinitialisation             |
| `lastname`   | Nom de l'utilsateur (et aussi celui utilisé pour le jeu)                                          |
| `firstname`  | Prénom de l'utilsateur (et aussi celui utilisé pour le jeu)                                       |
| `email`      | Adresse utilisée pour la connexion                                                                |
| `password`   | Mot de passe haché avec bcrypt                                                                    |
| `age`        | Âge du personnage                                                                                 |
| `story`      | Histoire du personnage                                                                            |
| `gender`     | Genre du personnage ; renommé depuis `sex` par une migration                                      |
| `weapon`     | Arme choisie par l'utilisateur à son inscription                                                  |
| `class`      | Classe du personnage choisie par l'utilisateur à son inscription                                  |
| `role`       | Rôle du compte (`user` par défaut, défini par la migration `20260907120000_add_user_metadata.js`) |
| `created_at` | Dates de dernière mise à jour, ajoutées par cette même migration                                  |
| `updated_at` | Dates de création et de dernière mise à jour, ajoutées par cette même migration                   |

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
| `inventory`  | Inventaire JSON, nullable                                                                                 |
| `intro_seen` | Introduction vue (booléen obligatoire, valeur par défaut `false`)                                         |

La migration crée une progression initiale pour les comptes déjà présents. Lors d'une nouvelle inscription, le compte et sa progression initiale sont créés dans une même transaction.

### 🔗 Relations

- Un compte `users` possède sa progression `user_game_progress`, identifiée par le même `user_id`.
- Un compte peut être associé à des jetons `password_reset_tokens`.
- La suppression d'un compte supprime en cascade ses lignes de progression et ses jetons de réinitialisation.
