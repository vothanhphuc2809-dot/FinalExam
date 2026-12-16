
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const BASE_URL = 'https://finalexam-dclh.onrender.com/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    timeout: 60000
});

// Tự động gửi JWT khi gọi API cần đăng nhập
api.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Ghi log lỗi
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.log('API ERROR:', {
            url: error.config?.url,
            status: error.response?.status,
            message: error.response?.data?.message || error.message
        });

        return Promise.reject(error);
    }
);

export default api;
