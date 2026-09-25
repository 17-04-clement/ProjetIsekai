import axios from 'axios';
import { getToken } from '@/composables/useAuth.js';

const api = axios.create({ baseURL: 'http://localhost:3000' });

// 🔐 Interceptor → ajoute le token automatiquement
api.interceptors.request.use(config => {

    const token = getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
