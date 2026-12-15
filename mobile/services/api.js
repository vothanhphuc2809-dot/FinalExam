
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

export const BASE_URL = 'https://phuc-clinic.onrender.com';

const api = axios.create({
    baseURL: BASE_URL + '/api',
    timeout: 120000,
    headers: {
        'Content-Type': 'application/json'
    }
});

api.interceptors.request.use(async config => {
    const token = await SecureStore.getItemAsync('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
