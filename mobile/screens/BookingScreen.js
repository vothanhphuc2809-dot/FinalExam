import React, { useEffect, useState } from 'react';
import {
    View, Text, TextInput, ScrollView,
    TouchableOpacity, StyleSheet, Alert,
    ActivityIndicator
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import Loading from '../components/Loading';
import { COLORS, SHADOW } from '../constants/theme';

export default function BookingScreen({ route, navigation }) {
    const { doctor } = route.params;

    const [schedules, setSchedules] = useState([]);
    const [selected, setSelected] = useState(null);
    const [reason, setReason] = useState('');
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        loadSchedules();
    }, []);

    async function loadSchedules() {
        try {
            const res = await api.get('/schedules', {
                params: { doctorId: doctor._id }
            });

            const data = res.data.schedules ||
                         res.data.data || res.data;

            setSchedules(Array.isArray(data) ? data : []);
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể tải lịch khám');
        } finally {
            setLoading(false);
        }
    }

    async function handleBooking() {
        if (!selected) {
            Alert.alert('Thông báo', 'Vui lòng chọn lịch khám');
            return;
        }

        if (!reason.trim()) {
            Alert.alert('Thông báo', 'Vui lòng nhập lý do khám');
            return;
        }

        try {
            setBusy(true);

            await api.post('/appointments', {
                doctorId: doctor._id,
                scheduleId: selected._id,
                reason: reason.trim()
            });

            Alert.alert(
                'Đặt lịch thành công',
                'Phiếu hẹn của bạn đã được gửi đến phòng khám.',
                [{
                    text: 'Xem phiếu hẹn',
                    onPress: () => navigation.navigate('Main', {
    screen: 'Appointments'
})
                }]
            );
        } catch (error) {
            Alert.alert(
                'Đặt lịch thất bại',
                error.response?.data?.message || error.message
            );
        } finally {
            setBusy(false);
        }
    }

    if (loading) return <Loading />;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={27} color="#FFF" />
                </TouchableOpacity>

                <Text style={styles.title}>Đặt lịch khám</Text>
                <Text style={styles.subtitle}>
                    Chủ động chăm sóc sức khỏe của bạn
                </Text>
            </View>

            <View style={styles.content}>
                <View style={styles.card}>
                    <Ionicons name="person-circle" size={60} color="#0D9488" />

                    <Text style={styles.name}>
                        {doctor.fullName || doctor.name}
                    </Text>

                    <Text style={styles.muted}>
                        PHÚC CLINIC - SMART HEALTH
                    </Text>
                </View>

                <Text style={styles.section}>Chọn lịch khám</Text>

                {schedules.length === 0 && (
                    <Text style={styles.muted}>
                        Hiện chưa có lịch khám phù hợp.
                    </Text>
                )}

                {schedules.map(item => {
                    const active = selected?._id === item._id;

                    return (
                        <TouchableOpacity
                            key={item._id}
                            onPress={() => setSelected(item)}
                            style={[
                                styles.slot,
                                active && styles.activeSlot
                            ]}
                        >
                            <Ionicons
                                name="calendar-outline"
                                size={25}
                                color={active ? '#FFF' : '#0D9488'}
                            />

                            <View style={{ flex: 1, marginLeft: 12 }}>
                                <Text style={[
                                    styles.date,
                                    active && { color: '#FFF' }
                                ]}>
                                    {item.date
                                        ? new Date(item.date).toLocaleDateString('vi-VN')
                                        : 'Lịch khám'}
                                </Text>

                                <Text style={{
                                    color: active ? '#FFF' : '#64748B'
                                }}>
                                    {item.startTime} - {item.endTime}
                                </Text>
                            </View>

                            {active && (
                                <Ionicons
                                    name="checkmark-circle"
                                    size={25}
                                    color="#FFF"
                                />
                            )}
                        </TouchableOpacity>
                    );
                })}

                <Text style={styles.section}>Lý do khám</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Nhập triệu chứng hoặc lý do khám..."
                    multiline
                    value={reason}
                    onChangeText={setReason}
                    textAlignVertical="top"
                />

                <TouchableOpacity
                    style={[styles.button, busy && { opacity: 0.6 }]}
                    onPress={handleBooking}
                    disabled={busy}
                >
                    {busy ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.buttonText}>
                            XÁC NHẬN ĐẶT LỊCH
                        </Text>
                    )}
                </TouchableOpacity>

                <Text style={styles.footer}>
                    PHÚC CLINIC © 2026 - Võ Thành Phúc
                </Text>
            </View>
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
        padding: 25,
        paddingTop: 55,
        paddingBottom: 35,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35
    },
    title: {
        fontSize: 30,
        color: '#FFF',
        fontWeight: '900',
        marginTop: 15
    },
    subtitle: {
        color: '#CCFBF1',
        marginTop: 8
    },
    content: {
        padding: 20
    },
    card: {
        backgroundColor: '#FFF',
        padding: 25,
        borderRadius: 24,
        alignItems: 'center',
        ...SHADOW
    },
    name: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.text,
        marginVertical: 10
    },
    muted: {
        color: COLORS.muted
    },
    section: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
        marginVertical: 20
    },
    slot: {
        backgroundColor: '#FFF',
        padding: 18,
        borderRadius: 17,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        ...SHADOW
    },
    activeSlot: {
        backgroundColor: '#0D9488'
    },
    date: {
        fontWeight: 'bold',
        fontSize: 16,
        color: COLORS.text,
        marginBottom: 5
    },
    input: {
        backgroundColor: '#FFF',
        borderRadius: 18,
        padding: 18,
        minHeight: 120,
        borderWidth: 1,
        borderColor: COLORS.border
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 19,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 25
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16
    },
    footer: {
        textAlign: 'center',
        color: COLORS.muted,
        fontSize: 12,
        marginVertical: 25
    }
});