
import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

import * as SecureStore from 'expo-secure-store';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Khôi phục phiên đăng nhập
    useEffect(() => {
        restoreSession();
    }, []);

    async function restoreSession() {
        try {
            const token = await SecureStore.getItemAsync('token');

            if (!token) {
                setUser(null);
                return;
            }

            // Gửi token lên Backend
            const response = await api.get('/profile', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.data?.user) {
                throw new Error('Không lấy được thông tin tài khoản');
            }

            setUser(response.data.user);

        } catch (error) {
            console.log(
                'RESTORE SESSION ERROR:',
                error.response?.status,
                error.response?.data?.message || error.message
            );

            await SecureStore.deleteItemAsync('token');
            setUser(null);

        } finally {
            setLoading(false);
        }
    }

    // Đăng nhập
    async function login(email, password) {
        try {
            const response = await api.post('/auth/login', {
                email: email.trim().toLowerCase(),
                password
            });

            const data = response.data;

            if (!data?.token || !data?.user) {
                throw new Error('Dữ liệu đăng nhập từ máy chủ không hợp lệ');
            }

            if (data.user.role !== 'patient') {
                throw new Error(
                    'Vui lòng sử dụng tài khoản bệnh nhân'
                );
            }

            await SecureStore.setItemAsync('token', data.token);

            setUser(data.user);

            return data.user;

        } catch (error) {
            console.log('LOGIN ERROR:', {
                status: error.response?.status,
                message: error.response?.data?.message || error.message
            });

            throw new Error(
                error.response?.data?.message ||
                (error.response?.status === 404
                    ? 'Không tìm thấy API đăng nhập. Kiểm tra địa chỉ Backend.'
                    : error.response?.status === 401
                    ? 'Email hoặc mật khẩu không đúng.'
                    : 'Không thể kết nối máy chủ. Vui lòng thử lại.')
            );
        }
    }

    // Đăng ký
    async function register(data) {
        try {
            const response = await api.post('/auth/register', data);
            return response.data;
        } catch (error) {
            console.log('REGISTER ERROR:', error.response?.data || error.message);
            throw new Error(
                error.response?.data?.message || 'Đăng ký thất bại'
            );
        }
    }

    // Đăng xuất
    async function logout() {
        await SecureStore.deleteItemAsync('token');
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                setUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
