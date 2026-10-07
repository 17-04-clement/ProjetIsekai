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
- Consultation et gestion de son profil

---

## 📸 Screenshots

### 🏠 Home

<img src="docs/screenshots/home.png" alt="Home" width="800">

### Dashboard (Utilisateur)

<img src="docs/screenshots/dashboard.png" alt="Dashboard utilisateur" width="800">

### Dashboard (Administrateur)

<img src="docs/screenshots/dashboard-user-admin.png" alt="Dashboard administrateur" width="800">

---

## 🛠️ Technologies

### Frontend
- Vite
- Vue 3
- Vue Router
- @vueuse/head
- Axios
- CSS

### Backend
- Node.js
- Express
- MySQL
- Nodemailer
- Zod

### Dépendances principales du backend
- mysql2
- jsonwebtoken
- bcrypt
- cors
- dotenv
- nodemon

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
    - MySQL
    - Nodemailer (pour le mot de passe oublié et envoi d'un e-mail de réinitialisation)
    - Zod (validation des données)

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

## 🌐 API Endpoints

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

### 🔐 Authentication — Routes publiques

| Route               | Description                                                |
|---------------------|------------------------------------------------------------|
| `POST /users/login` | Route pour se connecter avec son email et son mot de passe |
| `POST /users/`      | Route pour créer un nouveau compte utilisateur             |

### 🔑 Password Reset — Routes publiques

| Route                  | Description                                    |
|------------------------|------------------------------------------------|
| `POST /password/forgot-password` | Route pour obtenir le lien de réinitialisation |
| `POST /password/reset-password`  | Route pour réinitialiser son mot de passe      |

### 👤 Users — Routes administrateur

| Route                          | Description                                        |
|--------------------------------|----------------------------------------------------|
| `GET /users/`                  | Récupérer tous les utilisateurs — Admin            |
| `GET /users/:id`               | Récupérer un utilisateur par son ID — Admin        |
| `PUT /users/:id`               | Modifier les informations d'un utilisateur — Admin |
| `PATCH /users/update-role/:id` | Modifier le rôle d'un utilisateur — Admin          |
| `DELETE /users/:id`            | Supprimer un utilisateur — Admin                   |

### 👤 Profil — Routes utilisateurs

| Route               | Description                                                   |
|---------------------|---------------------------------------------------------------|
| `GET /me`           | Route pour obtenir ses informations — Utilisateur connecté    |
| `PATCH /me/update`  | Route pour modifier ses informations — Utilisateur connecté   |
| `PATCH /me/password`| Route pour modifier son mot de passe — Utilisateur connecté   |
| `DELETE /me/delete` | Route pour supprimer son compte — Utilisateur connecté        |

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
npm run start-dev
```

#### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

### Configuration

Le backend utilise le fichier `backend/.env` pour stocker les variables d'environnement nécessaires à son fonctionnement.

Configurez notamment :

- les informations de connexion à MySQL (`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`) ;
- un secret JWT d'au moins 32 caractères (`JWT_SECRET`) ;
- l'URL du frontend (`FRONTEND_URL`) ;
- les informations SMTP utilisées pour l'envoi des e-mails de réinitialisation (`MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASSWORD`, `MAIL_FROM`).

> ⚠️ Ne jamais commit de secrets ou de mots de passe dans le repository.

#### Configuration : Envoi des e-mails avec Gmail

Le backend utilise Nodemailer avec le serveur SMTP de Gmail pour envoyer les e-mails, notamment lors de la réinitialisation du mot de passe.

Les informations SMTP sont définies dans le fichier `backend/.env`.

##### Exemple de configuration `backend/.env`

```env
DB_HOST=localhost
DB_NAME=projetisekai
DB_USER=root
DB_PASSWORD=your-database-password

JWT_SECRET=replace-with-a-random-secret-of-at-least-32-characters
FRONTEND_URL=http://localhost:5173

MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=example@gmail.com
MAIL_PASSWORD=xxxx-xxxx-xxxx-xxxx
MAIL_FROM=example@gmail.com
```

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
