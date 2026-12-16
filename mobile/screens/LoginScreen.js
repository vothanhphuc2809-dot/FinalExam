import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
    ScrollView,
    KeyboardAvoidingView,
    Platform
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [busy, setBusy] = useState(false);

    async function handleLogin() {
    if (!email.trim() || !password) {
        Alert.alert('Thông báo', 'Vui lòng nhập email và mật khẩu');
        return;
    }

    try {
        setBusy(true);

        console.log('ĐANG GỬI YÊU CẦU ĐĂNG NHẬP');

        await login(email.trim(), password);

        console.log('ĐĂNG NHẬP THÀNH CÔNG');

    } catch (error) {
        console.log('LỖI ĐĂNG NHẬP:', error);

        const message =
            error.response?.data?.message ||
            error.message ||
            'Không thể đăng nhập';

        Alert.alert('Đăng nhập thất bại', message);

    } finally {
        setBusy(false);
    }
}

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.hero}>
                    <View style={styles.logo}>
                        <Ionicons
                            name="heart-pulse"
                            size={54}
                            color="#FFFFFF"
                        />
                    </View>

                    <Text style={styles.brand}>
                        PHÚC CLINIC
                    </Text>

                    <Text style={styles.subtitle}>
                        SMART HEALTH
                    </Text>

                    <Text style={styles.slogan}>
                        Chăm sóc tận tâm - Kết nối công nghệ
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.title}>
                        Chào mừng trở lại!
                    </Text>

                    <Text style={styles.description}>
                        Đăng nhập để đặt lịch khám dễ dàng
                    </Text>

                    <Text style={styles.label}>Email</Text>

                    <View style={styles.inputBox}>
                        <Ionicons
                            name="mail-outline"
                            size={22}
                            color="#0D9488"
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Nhập địa chỉ email"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>

                    <Text style={styles.label}>Mật khẩu</Text>

                    <View style={styles.inputBox}>
                        <Ionicons
                            name="lock-closed-outline"
                            size={22}
                            color="#0D9488"
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Nhập mật khẩu"
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                        />

                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                        >
                            <Ionicons
                                name={showPassword ? 'eye-off' : 'eye'}
                                size={22}
                                color="#64748B"
                            />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleLogin}
                        disabled={busy}
                    >
                        {busy ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.buttonText}>
                                ĐĂNG NHẬP
                            </Text>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('Register')}
                    >
                        <Text style={styles.register}>
                            Chưa có tài khoản? Đăng ký ngay
                        </Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.footer}>
                    Thiết kế và phát triển bởi Võ Thành Phúc
                </Text>

                <Text style={styles.footer}>
                    Dự án kết thúc môn 2026
                </Text>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#EAF5FF',
        paddingBottom: 30
    },
    hero: {
        backgroundColor: '#0D9488',
        paddingTop: 65,
        paddingBottom: 55,
        alignItems: 'center',
        borderBottomLeftRadius: 45,
        borderBottomRightRadius: 45
    },
    logo: {
        width: 95,
        height: 95,
        borderRadius: 30,
        backgroundColor: '#FFFFFF30',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 18
    },
    brand: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF'
    },
    subtitle: {
        fontSize: 15,
        letterSpacing: 5,
        color: '#CCFBF1',
        marginTop: 6
    },
    slogan: {
        color: '#FFFFFF',
        marginTop: 15,
        fontSize: 12
    },
    card: {
        marginHorizontal: 22,
        marginTop: -25,
        padding: 24,
        backgroundColor: '#FFFFFF',
        borderRadius: 26,
        elevation: 8
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#0F172A'
    },
    description: {
        color: '#64748B',
        marginTop: 8,
        marginBottom: 20
    },
    label: {
        fontWeight: '600',
        color: '#334155',
        marginBottom: 8,
        marginTop: 12
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 14,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: '#E2E8F0'
    },
    input: {
        flex: 1,
        paddingVertical: 15,
        paddingHorizontal: 10,
        color: '#0F172A'
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 18,
        borderRadius: 15,
        alignItems: 'center',
        marginTop: 25
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    },
    register: {
        textAlign: 'center',
        color: '#0D9488',
        fontWeight: '600',
        marginTop: 22
    },
    footer: {
        textAlign: 'center',
        color: '#64748B',
        fontSize: 11,
        marginTop: 14
    }
});