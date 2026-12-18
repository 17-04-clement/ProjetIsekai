// Importation des règles ESLint recommandées.
import js from '@eslint/js'

// Importation du resolver pour gérer les chemins des imports avec Next.js.
import { createNextImportResolver } from 'eslint-import-resolver-next'

// Importation du plugin pour vérifier les imports.
import { importX } from 'eslint-plugin-import-x'

// Importation des variables globales du navigateur et de Node.js.
import globals from 'globals'

// Importation du plugin ESLint pour Vue.js.
import pluginVue from 'eslint-plugin-vue'

// Importation du parser permettant à ESLint de comprendre les fichiers Vue.
import vueParser from 'vue-eslint-parser'

// Exportation de la configuration ESLint
export default [

    // Dossiers et fichiers à ignorer par ESLint
    {
        ignores: ['dist/**'],
    },

    // Configuration des fichiers JavaScript et Vue
    {
        files: ['**/*.{js,mjs,cjs,vue}'],
        languageOptions: {
        globals: {
            ...globals.browser,
            ...globals.node,
        },
        },
    },

    // Activation des règles ESLint recommandées pour JavaScript
    js.configs.recommended,

    // Activation des règles recommandées pour la gestion des imports
    importX.flatConfigs.recommended,

    // Activation des règles essentielles pour Vue.js
    ...pluginVue.configs['flat/essential'],

    // Configuration de la gestion des imports dans les fichiers Vue et JavaScript
    {
      settings: {

        // Extensions de fichiers prises en compte lors des imports
        'import-x/extensions': ['.js', '.mjs', '.cjs', '.vue', '.json'],

        // Utilisation du parser Vue pour analyser les fichiers .vue
        'import-x/parsers-next': [
          {
            parser: vueParser,
            extensions: ['.vue'],
          },
        ],

        // Configuration du resolver pour retrouver les chemins des imports
        'import-x/resolver-next': [createNextImportResolver({ jsconfig: true })],
      },
    },

    // Personnalisation de certaines règles ESLint
    {
        rules: {

            // Désactive la vérification des exports par défaut
            'import-x/default': 'off',

            // Autorise les composants Vue avec un seul mot dans leur nom
            'vue/multi-word-component-names': 'off',
        },
    },
];
