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
│   ├── DefaultHeader.vue       # Header réutilisable avec props/slots
│   ├── DefaultFooter.vue       # Footer réutilisable avec prop showHomeButton
│   ├── MainAcceuil.vue         # Contenu principal accueil
│   ├── MainConnexion.vue       # Contenu principal de connexion
│   ├── MainInscription.vue     # Formulaire d'inscription (utilise useInscription)
│   ├── MainProfile.vue         # Affichage du profil utilisateur
│   ├── ModalAccueil.vue        # Modale d'accueil (utilise BaseModal)
│   └── ModalInscription.vue    # Modale de confirmation d'inscription (utilise BaseModal)
├── composables/
    ├── useConnexion.js       # Logique réutilisable du formulaire de connexion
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
│   ├── Profile.vue           # Page de profil utilisateur
    ├── Connexion.vue         # Page de connextion
│   └── About.vue             # Page à propos (en développement)
├── App.vue                   # Composant racine
└── main.js                   # Point d'entrée de l'application
```

## 🎯 Améliorations Appliquées

### Refactorisation Récente
- ✅ **Composable `useConnexion`** : Logique du formulaire de connexion isolée et réutilisable
- ✅ **Composable `useInscription`** : Logique du formulaire inscription isolée et réutilisable
- ✅ **Séparation des constantes** : Données métier dans `constants/isekaiGame.js`
- ✅ **Objet réactif `form`** : Remplacement des multiples `ref` par un seul `reactive`
- ✅ **Réinitialisation d'arme** : Quand la classe change, l'arme est automatiquement réinitialisée
- ✅ **Gestion du localStorage** : Sauvegarde les données du formulaire localement
- ✅ **Composant `BaseModal`** : Styles et structure modale partagés pour éviter la duplication
- ✅ **Protection textarea** : Tronquage automatique des mots trop longs (>30 caractères)
- ✅ **Header réutilisable** : `DefaultHeader` avec props/slots pour personnalisation
- ✅ **Footer réutilisable** : `DefaultFooter` avec prop `showHomeButton` conditionnel
- ✅ **Page Profile** : Affichage de la carte de guilde avec données sauvegardées
- ✅ **Page Connexion** : Affichage de la page de connexion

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
| `/profile` | Profil utilisateur avec carte de guilde |
| `/connexion` | Formulaire de connexion du personnage |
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
- ✅ Page profil avec carte de guilde personnalisée
- ✅ Métadonnées SEO et Open Graph
- ✅ Composants réutilisables (BaseModal, DefaultHeader, DefaultFooter)
- ✅ Page de connexion qui fonctionne pour l'instant avec un utilisateur (en développement pour plusieurs...)

### À Venir
- 🔜 Page à propos avec univers
- 🔜 Backend API (authentification, sauvegarde persistante)
- 🔜 Dashboard utilisateur
- 🔜 Système de jeu approfondi

## 🏗️ Architecture des Composants

### Composants Réutilisables
- **`BaseModal`** : Structure de base pour toutes les modales avec styles partagés
- **`DefaultHeader`** : Header configurable via props (`title`, `intro`) et slot pour contenu personnalisé
- **`DefaultFooter`** : Footer partagé avec prop `showHomeButton` pour masquer le bouton de retour

### Pattern de Conception
- **Props** : Pour les données simples (titres, booléens)
- **Slots** : Pour le contenu HTML personnalisé
- **Emits** : Pour la communication parent-enfant (modales)

### Exemple d'Utilisation
```vue
<!-- Header personnalisé -->
<DefaultHeader title="🌌 Mon Titre" intro="Mon introduction">
  <p>Contenu supplémentaire dans le slot</p>
</DefaultHeader>

<!-- Footer conditionnel -->
<DefaultFooter :showHomeButton="false" />
```

## 📝 Licence

MIT License - Voir le fichier [LICENSE](LICENSE) pour plus de détails.

### Pourquoi MIT ?
La licence MIT est une licence open source permissive qui permet :
- ✅ Utilisation commerciale du code
- ✅ Modification et distribution
- ✅ Utilisation privée
- ⚠️ Obligation de conserver l'attribution originale

Elle est idéale pour les projets open source qui veulent maximiser la compatibilité et l'adoption.

Cette licence autorise n'importe qui à utiliser, modifier et distribuer ce code, même commercialement, tant que le copyright original et la licence sont conservés. C'est une licence très permissive qui encourage le partage et la collaboration.

## 👨‍💻 Auteur

Magniez Clément - ProjetIsekai - Traduction et refactorisation d'un projet HTML/CSS/JS original vers Vue 3

