# 🚪 ProjetIsekai

Un portail interactif vers un univers Isekai ! Un projet Vue 3 + Vite en cours de développement, construit à partir d'une traduction et refactorisation d'un projet HTML/CSS/JS original.

## 📖 Description

**ProjetIsekai** est une application web immersive permettant aux utilisateurs de :
- Découvrir l'univers de l'Isekai via une page d'accueil
- S'inscrire et créer leur propre personnage (nom, classe, arme, etc.)
- Explorer des pages supplémentaires et plus tard, interagir avec un backend

L'univers propose 9 classes jouables (Guerrier, Tank, Archer, Mage, Voleur, Invocateur, Soigneur, Nain, Fermier), chacune avec ses propres armes disponibles.

## 🛠️ Stack Technologique

- **Framework** : Vue 3 (Composition API)
- **Build Tool** : Vite
- **Routage** : Vue Router 5
- **Gestion des métadonnées** : @vueuse/head
- **Node** : ^20.19.0 || >=22.12.0

## 📁 Architecture du Projet

```
src/
├── assets/
│   └── main.css              # Styles globaux
├── components/
│   ├── BaseModal.vue           # Composant modal réutilisable (styles partagés)
│   ├── HeaderAccueil.vue       # En-tête page accueil
│   ├── HeaderInscription.vue   # En-tête page inscription
│   ├── MainAcceuil.vue         # Contenu principal accueil
│   ├── MainInscription.vue     # Formulaire d'inscription (utilise useInscription)
│   ├── FooterAcceuil.vue       # Pied de page accueil
│   ├── FooterInscription.vue   # Pied de page inscription
│   ├── ModalAccueil.vue        # Modale d'accueil (utilise BaseModal)
│   └── ModalInscription.vue    # Modale de confirmation d'inscription (utilise BaseModal)
├── composables/
│   └── useInscription.js     # Logique réutilisable du formulaire d'inscription
├── constants/
│   └── isekaiGame.js         # Données du jeu (classes, armes, emojis)
├── router/
│   └── index.js              # Configuration du routeur
├── utils/
│   └── helpers.js            # Fonctions utilitaires (formatage, etc.)
├── views/
│   ├── Accueil.vue           # Page d'accueil
│   ├── Inscription.vue       # Page d'inscription
│   └── About.vue             # Page à propos (en développement)
├── App.vue                   # Composant racine
└── main.js                   # Point d'entrée
```

## 🎯 Améliorations Appliquées

### Refactorisation Récente
- ✅ **Composable `useInscription`** : Logique du formulaire isolée et réutilisable
- ✅ **Séparation des constantes** : Données métier dans `constants/isekaiGame.js`
- ✅ **Objet réactif `form`** : Remplacement des multiples `ref` par un seul `reactive`
- ✅ **Réinitialisation d'arme** : Quand la classe change, l'arme est automatiquement réinitialisée
- ✅ **Gestion du localStorage** : Sauvegarde les données du formulaire localement
- ✅ **Composant `BaseModal`** : Styles et structure modale partagés pour éviter la duplication
- ✅ **Protection textarea** : Tronquage automatique des mots trop longs (>30 caractères)

## 🚀 Démarrage Rapide

### Pré-requis
- Node.js >= 20.19.0 ou >= 22.12.0
- npm

### Installation

```sh
npm install
```

### Développement (avec hot reload)

```sh
npm run dev
```

### Build pour production

```sh
npm run build
```

### Aperçu du build

```sh
npm run preview
```

## 📋 Routes

| Route | Description |
|-------|-------------|
| `/` | Page d'accueil avec introduction |
| `/inscription` | Formulaire d'inscription personnage |
| `/about` | Page à propos (en développement) |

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

## 🔮 Fonctionnalités

### Actuelles
- ✅ Page d'accueil immersive
- ✅ Formulaire d'inscription complet (nom, prénom, email, mot de passe, classe, arme, etc.)
- ✅ Validation du formulaire HTML5 + Vue
- ✅ Sauvegarde locale des données (localStorage)
- ✅ Modale de confirmation avec résumé des données
- ✅ Métadonnées SEO et Open Graph

### À Venir
- 🔜 Page connexion
- 🔜 Page à propos avec univers
- 🔜 Backend API (authentification, sauvegarde persistante)
- 🔜 Dashboard utilisateur
- 🔜 Système de jeu approfondi

## 💡 Notes de Développement

- Les données du jeu sont centralisées dans `constants/isekaiGame.js` pour faciliter les mises à jour
- Le composable `useInscription` peut être réutilisé ou servir de base pour d'autres formulaires
- Les styles globaux utilisent un dégradé bleu/violet thématique
- Le projet est prêt pour une intégration backend (remplacer localStorage par appels API)

## 📝 Licence

À définir

## 👨‍💻 Auteur

ProjetIsekai - Traduction et refactorisation d'un projet HTML/CSS/JS original vers Vue 3

