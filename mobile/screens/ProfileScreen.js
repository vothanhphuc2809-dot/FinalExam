import React, { useState } from 'react';
import {
    View, Text, TextInput, ScrollView,
    TouchableOpacity, StyleSheet, Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { COLORS, SHADOW } from '../constants/theme';

export default function ProfileScreen() {
    const { user, setUser, logout } = useAuth();

    const [fullName, setFullName] = useState(
        user?.fullName || user?.name || ''
    );

    const [phone, setPhone] = useState(user?.phone || '');
    const [address, setAddress] = useState(user?.address || '');
    const [busy, setBusy] = useState(false);

    async function saveProfile() {
        if (!fullName.trim() || !/^\d{10}$/.test(phone)) {
            Alert.alert(
                'Thông báo',
                'Vui lòng nhập họ tên và số điện thoại hợp lệ'
            );
            return;
        }

        try {
            setBusy(true);

            await api.put('/profile', {
                fullName: fullName.trim(),
                phone,
                address: address.trim()
            });

            const res = await api.get('/profile');
            setUser(res.data.user);

            Alert.alert('Thành công', 'Đã cập nhật thông tin cá nhân');
        } catch (error) {
            Alert.alert(
                'Lỗi',
                error.response?.data?.message || error.message
            );
        } finally {
            setBusy(false);
        }
    }

    function handleLogout() {
        Alert.alert(
            'Đăng xuất',
            'Bạn có muốn đăng xuất khỏi ứng dụng?',
            [
                { text: 'Không', style: 'cancel' },
                { text: 'Đăng xuất', onPress: logout }
            ]
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={55} color="#0D9488" />
                </View>

                <Text style={styles.name}>
                    {user?.fullName || user?.name}
                </Text>

                <Text style={styles.email}>{user?.email}</Text>

                <View style={styles.member}>
                    <Text style={styles.memberText}>
                        THÀNH VIÊN PHÚC CLINIC
                    </Text>
                </View>
            </View>

            <View style={styles.card}>
                <Text style={styles.title}>Thông tin cá nhân</Text>

                <Text style={styles.label}>Họ và tên</Text>
                <TextInput
                    style={styles.input}
                    value={fullName}
                    onChangeText={setFullName}
                />

                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={[styles.input, { color: '#94A3B8' }]}
                    value={user?.email || ''}
                    editable={false}
                />

                <Text style={styles.label}>Số điện thoại</Text>
                <TextInput
                    style={styles.input}
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                />

                <Text style={styles.label}>Địa chỉ</Text>
                <TextInput
                    style={styles.input}
                    value={address}
                    onChangeText={setAddress}
                    placeholder="Nhập địa chỉ"
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={saveProfile}
                    disabled={busy}
                >
                    <Text style={styles.buttonText}>
                        {busy ? 'ĐANG LƯU...' : 'LƯU THÔNG TIN'}
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.card}>
                <Text style={styles.title}>Về ứng dụng</Text>
                <Text style={styles.info}>PHÚC CLINIC - SMART HEALTH</Text>
                <Text style={styles.info}>Phiên bản: 1.0.0</Text>
                <Text style={styles.info}>Sinh viên: Võ Thành Phúc</Text>
                <Text style={styles.info}>Lớp: CDCNTT18A22</Text>
                <Text style={styles.info}>Dự án NodeJS & React Native</Text>
                <Text style={styles.info}>Chủ đề: 29</Text>
            </View>

            <TouchableOpacity
                style={styles.logout}
                onPress={handleLogout}
            >
                <Ionicons name="log-out-outline" size={23} color="#DC2626" />
                <Text style={styles.logoutText}>ĐĂNG XUẤT</Text>
            </TouchableOpacity>

            <Text style={styles.footer}>
                © 2026 PHÚC CLINIC
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background
    },
    header: {
        backgroundColor: '#0F766E',
        padding: 30,
        paddingTop: 55,
        alignItems: 'center',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40
    },
    avatar: {
        width: 100,
        height: 100,
        backgroundColor: '#CCFBF1',
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center'
    },
    name: {
        fontSize: 25,
        color: '#FFF',
        fontWeight: '900',
        marginTop: 18
    },
    email: {
        color: '#CCFBF1',
        marginTop: 8
    },
    member: {
        backgroundColor: '#FFFFFF25',
        padding: 12,
        borderRadius: 12,
        marginTop: 15
    },
    memberText: {
        color: '#FFF',
        fontSize: 11,
        fontWeight: 'bold'
    },
    card: {
        backgroundColor: '#FFF',
        padding: 22,
        borderRadius: 24,
        margin: 18,
        marginBottom: 0,
        ...SHADOW
    },
    title: {
        fontSize: 21,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 12
    },
    label: {
        fontWeight: '600',
        color: COLORS.text,
        marginTop: 12,
        marginBottom: 8
    },
    input: {
        backgroundColor: '#F1F5F9',
        padding: 15,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: COLORS.border
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 17,
        borderRadius: 15,
        alignItems: 'center',
        marginTop: 25
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold'
    },
    info: {
        color: COLORS.muted,
        lineHeight: 27
    },
    logout: {
        backgroundColor: '#FEE2E2',
        margin: 18,
        padding: 18,
        borderRadius: 17,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10
    },
    logoutText: {
        color: '#DC2626',
        fontWeight: 'bold'
    },
    footer: {
        textAlign: 'center',
        color: COLORS.muted,
        marginBottom: 25
    }
});