import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

import * as SecureStore from 'expo-secure-store';
import api from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        restoreSession();
    }, []);

    async function restoreSession() {
        try {
            const token = await SecureStore.getItemAsync('token');

            if (token) {
                const response = await api.get('/profile');
                setUser(response.data.user);
            }
        } catch (error) {
            await SecureStore.deleteItemAsync('token');
        } finally {
            setLoading(false);
        }
    }

    async function login(email, password) {
        const response = await api.post('/auth/login', {
            email,
            password
        });

        if (response.data.user.role !== 'patient') {
            throw new Error('Vui lòng sử dụng tài khoản bệnh nhân');
        }

        await SecureStore.setItemAsync(
            'token',
            response.data.token
        );

        setUser(response.data.user);
    }

    async function register(data) {
        return api.post('/auth/register', data);
    }

    async function logout() {
        await SecureStore.deleteItemAsync('token');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
            register,
            logout,
            setUser
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}