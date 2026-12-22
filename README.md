# 🚪 ProjetIsekai - Fullstack Web App

ProjetIsekai est une application web fullstack permettant aux utilisateurs de découvrir et se plonger dans un univers inspiré du genre isekai, mettant en scène des mondes parallèles, où ils peuvent s’inscrire en créant un personnage d'aventurier, se connecter et accéder à un profil personnalisé et pouvoir modifier ses informations. Ce projet provient également d’une refactorisation progressive d’un ancien projet frontend HTML/CSS/JS personnel que j'avais commencé et que j'ai voulu désormais transformé en application moderne connectée à une API.

Le projet repose sur :

- **Frontend** : Vue.js + Vite
- **Backend** : Node.js + Express
- **Base de données** : MySQL

---

## ✨ Fonctionnalités

### 👤 Utilisateur

- Création de compte et connexion
- Authentification et autorisation via JWT
- Réinitialisation de son mot de passe avec la fonctionnalité du "mot de passe oublié"
- Consultation et gestion de son profil, avec une carte de guilde retournable affichant les informations du personnage et sa progression
- Accès à une mini-aventure personnalisée avec niveau, or, inventaire et donjons à explorer
- Achat d'objets (potions) dans le magasin du jeu avec son or, et vente d'objets de son inventaire
- Combats de donjon au tour par tour, résolus et sauvegardés par le serveur, avec une potion et une compétence utilisables une fois par combat
- Consultation du bestiaire, des fiches de monstres et de leurs butins possibles
- Consultation des donjons actifs et de leurs monstres disponibles, avec leur image personnalisée en arrière-plan

### 🛡️ Administrateur

- Gestion des comptes et des rôles utilisateur
- Création, consultation, modification (y compris de l'image), activation/désactivation et suppression des donjons
- Gestion des monstres et de leurs associations aux donjons, avec ordre d'apparition et disponibilité
- Gestion des objets de l'Isekai (jeu) et de leurs associations aux monstres (appellé butins), avec chances de drop et quantités
- Gestion du magasin du jeu : ajout d'objets existants, modification du prix et de la disponibilité, retrait du magasin
- Conservation de la position de défilement des listes d'administration lorsqu'on revient d'une fiche, d'une modification ou d'un écran de gestion associé
- Les monstres sans butin sont indisponibles; les donjons sans monstre disponible sont désactivés

---

## 📸 Screenshots

### 🏠 Home

<img src="docs/screenshots/home.png" alt="Home" width="800">

### Login

<img src="docs/screenshots/login.png" alt="Login" width="800">

### Dashboard (Utilisateur connecté)

<img src="docs/screenshots/dashboard-user.png" alt="Dashboard utilisateur" width="800">

### Dashboard (Administrateur connecté)

<img src="docs/screenshots/dashboard-user-admin.png" alt="Dashboard administrateur" width="800">

### Game intro-menu (Utilisateur connecté)

<img src="docs/screenshots/game-intro.png" alt="Game intro-menu utilisateur" width="800">

### Game detail-dungeon (Utilisateur connecté)

<img src="docs/screenshots/dungeon-detail-game.png" alt="Game detail-dungeon utilisateur" width="800">

### Game Player Inventory (Utilisateur connecté)

<img src="docs/screenshots/player-inventory.png" alt="Game user inventory" width="800">

### Game Shop Buy (Utilisateur connecté)

<img src="docs/screenshots/game-shop-buy.png" alt="Game shop buy" width="800">

### Game Shop Sell (Utilisateur connecté)

<img src="docs/screenshots/game-shop-sell.png" alt="Game shop buy" width="800">

---

## 🛠️ Technologies

### Frontend
- Vite
- Vue 3
- Vue Router
- @vueuse/head
- Axios
- ESLint
- CSS
- Variables d'environnement Vite (`VITE_API_URL`) pour configurer l'URL de l'API

### Backend
- Node.js
- Express
- MySQL
- Knex pour les migrations de base de données
- Nodemailer
- Zod

### Dépendances principales du backend
- mysql2
- multer pour le téléversement des images de donjons, monstres et objets (butins)
- jsonwebtoken
- bcrypt
- cors
- dotenv
- nodemon
- ESLint

### Authentication
- JWT

---

## 🏗️ Architecture

ProjetIsekai est organisé selon une architecture séparant le frontend Vue.js de l'API backend Node.js.

### Frontend

Le frontend est développé avec Vue 3 et communique avec l'API backend via des requêtes HTTP.

- Vue.js
    - Views
    - Components
    - Composables
    - Router
    - Services API

La couche API centralise les appels vers le backend, tandis que les composables et composants gèrent la logique et l'affichage côté client.

### Backend

Le backend suit une séparation en plusieurs couches :

- Node.js (+ Express)
    - HTTP Request (Routes)
    - Controllers — gèrent les requêtes HTTP et les réponses de l'API.
    - Services — contiennent la logique métier de l'application.
    - Repositories — gèrent l'accès aux données.
    - Middleware
    - Validators — valident les données entrantes avec Zod.
    - Nodemailer (pour le mot de passe oublié et envoi d'un e-mail de réinitialisation)
    - Migrations Knex pour l'évolution du schéma MySQL.
    - MySQL

Cette séparation permet de limiter les responsabilités de chaque couche et de rendre le code plus facile à maintenir et à faire évoluer.

### Architecture du projet :

```text
┌────────────────────────┐
│       Vue 3 / Vite     │
│                        │
│ Views / Components     │
│ Composables / Router   │
│ Axios                  │
└───────────┬────────────┘
            │ HTTP / JWT
            ▼
┌────────────────────────┐
│    Node.js / Express   │
│                        │
│ Routes                 │
│ Controllers            │
│ Services               │
│ Repositories           │
│ Middleware             │
└──────┬────────────┬────┘
       │            │
       ▼            ▼
  ┌─────────┐ ┌────────────┐
  │  MySQL  │ │ Nodemailer │
  │         │ │    SMTP    │
  └─────────┘ └────────────┘
```

### Screenshoot des schémas de mes tables de la BDD de mon projet :

<img src="docs/screenshots/schémas_tables_BDD_projet.png" alt="Schema BDD table project" width="800">

---

## 🔐 Authentification & Autorisation

### 🔐 Authentification JWT

L'application utilise une authentification basée sur des JSON Web Tokens (JWT).

Le processus d'authentification est le suivant :

```text
Utilisateur
    │
    │ POST /users/login
    ▼
Frontend Vue.js
    │
    │ HTTP Request
    ▼
API Node.js / Express
    │
    ├── Vérification des identifiants
    │
    └── Génération du JWT
            │
            ▼
        Frontend Vue.js
            │
            │ JWT
            ▼
        Requêtes authentifiées
            │
            ▼
        API Node.js
```

> ⚠️ **Note concernant la sécurité**
>
> Les JWT sont actuellement stockés dans le `localStorage`.
> Cette approche a été retenue pour simplifier la gestion de
> l'authentification côté frontend.
>
> Une évolution prévue consiste à utiliser des cookies `HttpOnly`
> et `Secure`, afin de réduire l'exposition du token côté JavaScript
> et de garantir sa transmission uniquement via HTTPS.

### 🔑 Réinitialisation du mot de passe

L'application dispose d'un système de récupération de mot de passe via e-mail.

Le processus repose sur un token temporaire, stocké sous forme de hash SHA-256 en base de données, permettant à l'utilisateur de définir un nouveau mot de passe sans avoir accès à son ancien mot de passe.

1. L'utilisateur renseigne son adresse e-mail via le formulaire « Mot de passe oublié ».
2. Le backend génère un token aléatoire temporaire.
3. Seul le hash SHA-256 du token est enregistré en base de données.
4. Un e-mail contenant le lien de réinitialisation est envoyé via Nodemailer.
5. L'utilisateur accède au formulaire de réinitialisation depuis ce lien.
6. Le backend vérifie le hash du token ainsi que sa date d'expiration.
7. Le nouveau mot de passe est hashé avec bcrypt avant d'être enregistré en base de données.
8. Après une réinitialisation réussie, le token est supprimé de la base de données et devient inutilisable.

---

## 🌐 API et navigation

Les détails des routes backend (API), des pages frontend, des règles d'accès et des données de progression sont regroupés dans un document dédié :

👉 [Consulter les routes API et frontend](./docs/API_ROUTES.md)

---

## 🚀 Installation et démarrage

### Prérequis
- Node.js 20.19+ ou 22.12+
- npm
- MySQL 8+

### Installation

#### 1. Cloner le projet

```bash
# Cloner le projet
git clone <repository-url>
cd ProjetIsekai
```

#### 2. Backend
```bash
cd backend
npm install
```

Configurez ensuite `backend/.env` comme indiqué dans la section [Configuration](#configuration), créez la base MySQL indiquée par `DB_NAME`, puis lancez les migrations et le serveur depuis le dossier `backend` :

```bash
npm run migrate
npm run seed
npm run start-dev
```

`npm run migrate` crée les tables de l'application et applique les migrations en attente. `npm run seed` ajoute ou met à jour les données de départ (donjons, monstres, objets du jeu, associations des 'butins' (objets du jeu) aux monstres et objets du magasin) ; cette commande est réexécutable. Pour annuler la dernière migration, la commande disponible est `npm run migrate:rollback`.

#### 3. Frontend

Dans un autre terminal, depuis la racine du projet :

```bash
cd frontend
npm install
```

Copiez `frontend/.env.example` vers `frontend/.env`, puis démarrez Vite :

```bash
npm run dev
```

### Configuration

Le backend utilise le fichier `backend/.env` pour stocker les variables d'environnement nécessaires à son fonctionnement.
Pour le créer, copiez `backend/.env.example` vers `backend/.env`. Le frontend utilise de la même manière `frontend/.env.example` comme modèle pour `frontend/.env`.

Sous Windows PowerShell, depuis la racine du projet :

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

Sous macOS/Linux :

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Modifiez les fichiers `.env` copiés pour renseigner vos paramètres locaux. Ne remplacez pas les valeurs du fichier d'exemple par des secrets réels et ne partagez jamais les fichiers `.env`.

Configurez notamment :

- les informations de connexion à MySQL (`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`) ;
- un secret JWT d'au moins 32 caractères (`JWT_SECRET`) ;
- l'URL du frontend (`FRONTEND_URL`), l'URL de l'API côté frontend (`VITE_API_URL`) et l'URL publique du backend (`API_PUBLIC_URL`) ;
- les informations SMTP utilisées pour l'envoi des e-mails de réinitialisation (`MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASSWORD`, `MAIL_FROM`).

> ⚠️ Ne jamais commit de secrets ou de mots de passe dans le repository.

`VITE_API_URL` est intégrée au build frontend et visible par les visiteurs : elle doit contenir uniquement l'adresse publique de l'API, jamais de secret. En local, les valeurs d'exemple pointent vers `http://localhost:3000` (API) et `http://localhost:5173` (frontend). Au déploiement, remplacez ces valeurs dans la configuration d'environnement de l'hébergeur par les URL publiques correspondantes. Le frontend doit être reconstruit après la configuration de `VITE_API_URL`.
Après toute modification de `frontend/.env`, redémarrez le serveur Vite pour qu'il prenne en compte la nouvelle valeur.

`API_PUBLIC_URL` est l'adresse publique du backend utilisée pour construire les liens des images téléversées. En local, utilisez `http://localhost:3000`; en production, configurez l'adresse HTTPS publique de l'API. Cette URL est fournie par le backend et ne dépend pas des en-têtes de la requête d'upload.
Les images de donjon, de monstre et d'objet sont enregistrées dans `backend/uploads/images/dungeons/`, `backend/uploads/images/monsters/` et `backend/uploads/images/items/`. En production, assurez-vous que ces dossiers utilisent un stockage persistant ; certains hébergeurs effacent les fichiers locaux lors d'un redémarrage ou d'un redéploiement.

#### Configuration : Envoi des e-mails avec Gmail

Le backend utilise Nodemailer avec le serveur SMTP de Gmail pour envoyer les e-mails, notamment lors de la réinitialisation du mot de passe.

Les informations SMTP sont définies dans le fichier `backend/.env`.

Le fichier `backend/.env.example` contient un modèle complet, y compris les variables SMTP. Copiez-le vers `backend/.env` puis remplacez les valeurs d'exemple par celles de votre environnement.

⚠️ Le fichier `backend/.env` contient des informations sensibles et ne doit jamais être envoyé sur Git. Remplacez toutes les valeurs d'exemple par celles de votre environnement.

#### ⚠️ Mot de passe d'application Google ⚠️

Pour envoyer des e-mails via Gmail avec Nodemailer, vous devez utiliser un mot de passe d'application Google plutôt que le mot de passe habituel du compte Google.

Pour créer ce mot de passe :

- Activez la validation en deux étapes sur le compte Google.
- Accédez aux paramètres de sécurité du compte Google.
- Ouvrez la section Mots de passe des applications.
- Créez un nouveau mot de passe d'application pour le projet.
- Utilisez le mot de passe généré dans MAIL_PASSWORD.
- Le mot de passe d'application est différent du mot de passe habituel du compte Google et doit rester confidentiel.

#### 🛠️ Problèmes SMTP

Si vous rencontrez une erreur `self-signed certificate in certificate chain`
avec Nodemailer en environnement local, consultez le guide :

👉 [Guide de dépannage SMTP](./docs/SMTP_TROUBLESHOOTING.md)

### 🌐 URLs

- Frontend : `http://localhost:5173`
- API : `http://localhost:3000`

---

## 📁 Structure du projet

La structure détaillée du projet est disponible dans la documentation dédiée :

👉 [Voir la structure détaillée du projet](./docs/PROJECT_STRUCTURE.md)

---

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

Les classes et les armes sont actuellement définies dans le code (`frontend/src/constants/isekaiGame.js`), tout comme les statistiques de base et la progression des classes (`backend/src/utils/characterStats.js`) ; elles ne sont pas encore administrables en base de données. Les PV maximum de départ dépendent de la classe. Les données de départ des donjons, monstres, objets et associations sont gérées par des seeds Knex dans `backend/src/database/seeds/`.

Les combats de donjon sont calculés côté serveur. La progression et les PV du joueur sont conservés en base de données ; l'état d'un combat en cours (monstres, PV, tour, historique, butins, et utilisation de la potion et de la compétence) est sauvegardé afin de pouvoir le reprendre après un rechargement. Une victoire ou une défaite restaure les PV du joueur. Dans l'historique, les apparitions, récompenses et résultats de fin sont affichés comme des événements distincts des actions du joueur et des monstres; l'expérience et le résultat du butin sont regroupés dans un seul événement par monstre. La modale de résultat apparaît 1,5 seconde après l'animation de fin du combat.

---

## 🚧 Roadmap

### 🔮 Évolutions prévues

- Centralisation de l'état d'authentification avec Pinia
- Mise en place d'intercepteurs Axios pour gérer automatiquement l'expiration des sessions
- Mise en place de guards Vue Router plus avancés
- Amélioration et nettoyage progressif du code
- Correction des bugs éventuels
- Mise en place de tests automatisés

---

## 🧪 Tests

Les tests automatisés ne sont pas encore implémentés.
Ils font partie des prochaines améliorations prévues.

---

## 📌 Objectif du projet

Ce projet a été réalisé pour approfondir mes connaissances en développement web full-stack, en concevant une application complète allant du frontend jusqu'à la base de données.

Les principaux objectifs étaient de :

- créer un frontend en Vue.js consommant une API REST
- développer une API RESTful avec Node.js (Express)
- mettre en œuvre l'authentification et l'autorisation via JWT
- structurer le backend en utilisant des contrôleurs, des services et des repositories
- gérer le contenu généré par les utilisateurs ainsi que les accès basés sur les rôles

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

**🔮🎮 Merci d'avoir pris le temps de découvrir ProjetIsekai ! J'espère que vous avez apprécié le projet. Et surtout... rêver d'aventure ! 🔮🎮! ^^ ! 🔮**
