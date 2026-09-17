# 🚪 ProjetIsekai - Fullstack Web App

ProjetIsekai est une application web fullstack permettant aux utilisateurs de découvrir et se plonger dans un univers inspiré des animé style isekai (des mondes parallèles), où ils peuvent s’inscrire en créant un personnage d'aventurier, se connecter et accéder à un profil personnalisé et pouvoir modifier ces informations. Ce projet provient également d’une refactorisation progressive d’un ancien projet frontend HTML/CSS/JS personnel que j'avais commencé et que j'ai voulu désormais transformé en application moderne connectée à une API.

Le projet repose sur :

- **Frontend** : VueJS + Vite
- **Backend**  : Node.js + Express
- **Database** : MySQL

---

## ✨ Fonctionnalités

### 👤 Utilisateur

- Création de compte et connexion
- Authentification et autorisation via JWT
- Consultation et gestion de son profil

---

## 📸 Screenshots

### 🏠 Home

<img src="docs/screenshots/home.png" alt="Home" width="800">

### Dashboard (Utilisateur)

<img src="docs/screenshots/dashboard.png" alt="Home" width="800">

### Dashboard (Administrateur)

<img src="docs/screenshots/dashboard-user-admin.png" alt="Home" width="800">

---

## 🛠️ Technologies

### Frontend
- Vite
- Vue 3 (Composition API)
- Vue Router
- @vueuse/head
- Axios
- CSS

### Backend
- NodeJS
- mysql2
- jsonwebtoken
- bcrypt
- express
- cors
- dotenv
- nodemon
- zod

### Authentication
- JWT

---

## 🏗️ Architecture

ProjetIsekai est organisé selon une architecture séparant le frontend VueJS de l'API backend NodeJS.

### Frontend

Le frontend est développé avec React et communique avec l'API backend via des requêtes HTTP.

- VueJS
    - Views
    - Components
    - Composables
    - Router
    - Service (api)

La couche API centralise les appels vers le backend, tandis que les hooks et composants gèrent la logique et l'affichage côté client.

### Backend

Le backend suit une séparation en plusieurs couches :

- NodeJS (+ Express)
    - HTTP Request (Routes)
    - Controllers — gèrent les requêtes HTTP et les réponses de l'API.
    - Services — contiennent la logique métier de l'application.
    - Repositories — gèrent l'accès aux données.
    - Middleware
    - MySQL
    - Zod (validators schemas)

Cette séparation permet de limiter les responsabilités de chaque couche et de rendre le code plus facile à maintenir et à faire évoluer.

---

## 🔐 Authentication & Authorization

### 🔑 Authentification JWT

L'application utilise une authentification basée sur des JSON Web Tokens (JWT).

Le processus d'authentification est le suivant :

- User
    - Login

- NodeJS Frontend
    - HTTP Request (Routes)

- JWT Service
    - JWT

- NodeJS Frontend
    - Authenticated requests

> Note: ⚠️ les tokens JWT sont stockés dans le `localStorage`.
> Cette approche est conservée pour simplifier l'implémentation côté frontend.
> Une évolution prévue consiste à utiliser des cookies `HttpOnly` afin de limiter
> l'exposition du token côté JavaScript.

---

## 🌐 API Endpoints

### 🔐 Authentication (Tous public)

| Route               | Description                                                |
|---------------------|------------------------------------------------------------|
| `POST /users/login` | Route pour se connecter avec son email et son mot de passe |
| `POST /users/`      | Route pour la création d'un compte d'un nouveau profile    |

### 👤 Users (Utilisé par l'admin)

| Route                          | Description                                               |
|--------------------------------|-----------------------------------------------------------|
| `GET /users/`                  | Route pour obtenir tous les utilisateur                   |
| `GET /users/:id`               | Route pour obtenir un utilisateur selon son id            |
| `PUT /users/:id`               | Route pour modifier les infos d'un utilisateur par son id |
| `PATCH /users/update-role/:id` | Route pour modifier le rôle d'un utilisateur par son id   |
| `DELETE /users/:id`            | Route pour supprimer un utilisateur par son id            |

### 👤 Profile (Utilisé par l'utilisateur connecté)

| Route               | Description                                                   |
|---------------------|---------------------------------------------------------------|
| `GET /me/`          | Route pour obtenir les infos de l'utilisateur connecté        |
| `PUT /me/udpate`    | Route pour modifier les infos de l'utilisateur connecté       |
| `PATCH /me/password`| Route pour modifier le mot de passe de l'utilisateur connecté |
| `DELETE /me/delete` | Route pour supprimer l'utilisateur connecté                   |

---

## 🚀 Installation et démarrage

### Prérequis
- Node.js 18+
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
npm run start-dev
```

#### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

### Configuration

Le backend accepte l'origine définie par `FRONTEND_URL` dans `backend/.env` (par défaut : `http://localhost:5173`).

De plus modifier le fichier .env pour ajouter vos identifiants et mdp de votre BDD en local.

> Ne jamais commit de secrets ou de mots de passe dans le repository.

### 🌐 URLs

- Frontend : `http://localhost:5173`
- API : `https://localhost:3000`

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

---

## 🚧 Roadmap

### 🔮 Évolutions à prévoir

- Modifications minimes du codes (titre des fichiers, espaces, résolution de bugs...)
- Pinia (state management auth)
- Axios interceptors (auto logout)
- Guards Vue Router avancés

---

## 🧪 Tests

Les tests automatisés ne sont pas encore implémentés.
Ils font partie des prochaines améliorations prévues.

---

## 📌 Objectif du projet

Ce projet a été réalisé pour approfondir mes connaissances en développement web full-stack, en concevant une application complète allant du frontend jusqu'à la base de données.

Les principaux objectifs étaient de :

- créer un frontend en VueJS consommant une API REST
- développer une API RESTful avec NodeJS (Express)
- mettre en œuvre l'authentification et l'autorisation via JWT
- structurer le backend en utilisant des contrôleurs, des services et des dépôts (repository)
- gérer le contenu généré par les utilisateurs ainsi que les accès basés sur les rôles

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

**🔮🎮 Merci d'avoir pris le temps de découvrir ProjetIsekai ! J'espère que vous avez apprécié le projet. Et surtout... rêver d'aventure ! 🔮🎮! ^^ ! 🔮**
