// Importation des règles ESLint recommandées.
import js from '@eslint/js';

// Importation du resolver pour gérer les chemins des imports.
import { createNextImportResolver } from 'eslint-import-resolver-next';

// Importation du plugin pour vérifier les imports.
import { importX } from 'eslint-plugin-import-x';

// Importation des variables globales de Node.js.
import globals from 'globals';

// Exportation de la configuration ESLint
export default [
    // Dossiers à ignorer
    {
        ignores: ['node_modules/**'],
    },

    // Activation des règles ESLint recommandées pour JavaScript
    js.configs.recommended,

    // Activation des règles recommandées pour la gestion des imports
    importX.flatConfigs.recommended,

    // Configuration des fichiers JavaScript du backend
    {
        files: ['**/*.{js,mjs,cjs}'],
        languageOptions: {
            sourceType: 'module',
            globals: {
                ...globals.node,
            },
        },
        settings: {
            'import-x/extensions': ['.js', '.mjs', '.cjs', '.json'],
            'import-x/resolver-next': [createNextImportResolver()],
        },
        rules: {
            // Avertit sur les variables non utilisées (sauf celles commençant par _ comme _next)
            'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
            // Autorise les console.log côté serveur
            'no-console': 'off',
            // Désactive la vérification des exports par défaut (pratique avec Express/Knex)
            'import-x/default': 'off',
        },
    },
];
