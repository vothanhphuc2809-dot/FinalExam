import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Alert,
    ActivityIndicator
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
    const { register } = useAuth();

    const [form, setForm] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const [busy, setBusy] = useState(false);

    function update(key, value) {
        setForm(old => ({
            ...old,
            [key]: value
        }));
    }

    async function handleRegister() {
        if (Object.values(form).some(v => !v.trim())) {
            Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            Alert.alert('Thông báo', 'Email không hợp lệ');
            return;
        }

        if (!/^\d{10}$/.test(form.phone)) {
            Alert.alert('Thông báo', 'Số điện thoại phải có 10 chữ số');
            return;
        }

        if (form.password.length < 8) {
            Alert.alert('Thông báo', 'Mật khẩu phải có ít nhất 8 ký tự');
            return;
        }

        if (form.password !== form.confirmPassword) {
            Alert.alert('Thông báo', 'Mật khẩu xác nhận không khớp');
            return;
        }

        try {
            setBusy(true);

            await register({
                fullName: form.fullName.trim(),
                email: form.email.trim(),
                phone: form.phone,
                password: form.password
            });

            Alert.alert(
                'Thành công',
                'Đăng ký tài khoản thành công!',
                [{
                    text: 'Đăng nhập',
                    onPress: () => navigation.goBack()
                }]
            );
        } catch (error) {
            Alert.alert(
                'Đăng ký thất bại',
                error.response?.data?.message ||
                error.message
            );
        } finally {
            setBusy(false);
        }
    }

    const fields = [
        ['fullName', 'Họ và tên', 'person-outline'],
        ['email', 'Địa chỉ email', 'mail-outline'],
        ['phone', 'Số điện thoại', 'call-outline'],
        ['password', 'Mật khẩu', 'lock-closed-outline'],
        ['confirmPassword', 'Xác nhận mật khẩu', 'shield-checkmark-outline']
    ];

    return (
        <ScrollView
            style={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons
                        name="arrow-back"
                        size={28}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>

                <Text style={styles.brand}>
                    PHÚC CLINIC
                </Text>

                <Text style={styles.subtitle}>
                    Khởi đầu hành trình sống khỏe
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.title}>
                    Tạo tài khoản
                </Text>

                <Text style={styles.description}>
                    Đăng ký để sử dụng dịch vụ phòng khám
                </Text>

                {fields.map(([key, label, icon]) => (
                    <View key={key}>
                        <Text style={styles.label}>
                            {label}
                        </Text>

                        <View style={styles.inputBox}>
                            <Ionicons
                                name={icon}
                                size={22}
                                color="#0D9488"
                            />

                            <TextInput
                                style={styles.input}
                                placeholder={label}
                                value={form[key]}
                                onChangeText={value => update(key, value)}
                                secureTextEntry={
                                    key === 'password' ||
                                    key === 'confirmPassword'
                                }
                                autoCapitalize={
                                    key === 'fullName' ? 'words' : 'none'
                                }
                                keyboardType={
                                    key === 'phone'
                                        ? 'phone-pad'
                                        : key === 'email'
                                        ? 'email-address'
                                        : 'default'
                                }
                            />
                        </View>
                    </View>
                ))}

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleRegister}
                    disabled={busy}
                >
                    {busy ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.buttonText}>
                            ĐĂNG KÝ TÀI KHOẢN
                        </Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.link}>
                        Đã có tài khoản? Đăng nhập
                    </Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.footer}>
                PHÚC CLINIC © 2026 - Võ Thành Phúc
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EAF5FF'
    },
    header: {
        backgroundColor: '#0D9488',
        padding: 25,
        paddingTop: 55,
        paddingBottom: 50,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35
    },
    brand: {
        fontSize: 30,
        fontWeight: '900',
        color: '#FFFFFF',
        marginTop: 20
    },
    subtitle: {
        color: '#CCFBF1',
        marginTop: 8
    },
    card: {
        backgroundColor: '#FFFFFF',
        margin: 20,
        marginTop: -25,
        padding: 22,
        borderRadius: 25,
        elevation: 6
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#0F172A'
    },
    description: {
        color: '#64748B',
        marginTop: 8,
        marginBottom: 15
    },
    label: {
        color: '#334155',
        fontWeight: '600',
        marginTop: 12,
        marginBottom: 7
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 13,
        borderRadius: 13,
        backgroundColor: '#F1F5F9',
        borderWidth: 1,
        borderColor: '#E2E8F0'
    },
    input: {
        flex: 1,
        paddingVertical: 14,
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
        fontWeight: 'bold'
    },
    link: {
        textAlign: 'center',
        color: '#0D9488',
        marginTop: 20,
        fontWeight: '600'
    },
    footer: {
        textAlign: 'center',
        color: '#64748B',
        marginBottom: 25,
        fontSize: 12
    }
});