# 🌐 Routes API

Ce document décrit les routes HTTP exposées par l'API ProjetIsekai.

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
