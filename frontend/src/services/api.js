// Importation des dépendances nécessaires pour les requêtes HTTP.
import axios from 'axios';

// Importation des composables utilisés pour la gestion de l'authentification.
import { getToken } from '@/composables/auth/useAuth.js';

// Initialisation et configuration de l'instance Axios.
const api = axios.create({
    baseURL: (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')
});

// Définition d'un intercepteur pour les requêtes HTTP.
api.interceptors.request.use((config) => {

    const token = getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Exportation de l'instance Axios configurée.
export default api;
