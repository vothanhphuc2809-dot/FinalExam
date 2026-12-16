import React, { useState, useCallback } from 'react';
import {
    View, Text, FlatList, TouchableOpacity,
    StyleSheet, Alert, RefreshControl
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import Loading from '../components/Loading';
import { COLORS, SHADOW } from '../constants/theme';

const STATUS = {
    pending: ['Chờ xác nhận', '#D97706', '#FEF3C7'],
    confirmed: ['Đã xác nhận', '#2563EB', '#DBEAFE'],
    completed: ['Hoàn thành', '#16A34A', '#DCFCE7'],
    cancelled: ['Đã hủy', '#DC2626', '#FEE2E2']
};

export default function AppointmentsScreen() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    async function loadAppointments() {
        try {
            const res = await api.get('/appointments');

            const data = res.data.appointments ||
                         res.data.data || res.data;

            setAppointments(Array.isArray(data) ? data : []);
        } catch (error) {
            Alert.alert(
                'Lỗi',
                error.response?.data?.message ||
                'Không thể tải phiếu hẹn'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }

    useFocusEffect(
        useCallback(() => {
            loadAppointments();
        }, [])
    );

    function cancelAppointment(id) {
        Alert.alert(
            'Hủy lịch khám',
            'Bạn có chắc chắn muốn hủy phiếu hẹn này?',
            [
                { text: 'Không', style: 'cancel' },
                {
                    text: 'Hủy lịch',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await api.delete(`/appointments/${id}`);
                            Alert.alert('Thành công', 'Đã hủy lịch khám');
                            loadAppointments();
                        } catch (error) {
                            Alert.alert(
                                'Lỗi',
                                error.response?.data?.message ||
                                'Không thể hủy lịch khám'
                            );
                        }
                    }
                }
            ]
        );
    }

    if (loading) return <Loading />;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Phiếu hẹn của tôi</Text>
                <Text style={styles.subtitle}>
                    Theo dõi hành trình chăm sóc sức khỏe
                </Text>

                <View style={styles.total}>
                    <Ionicons
                        name="clipboard-outline"
                        size={30}
                        color="#FFF"
                    />

                    <Text style={styles.totalText}>
                        {appointments.length} phiếu hẹn
                    </Text>
                </View>
            </View>

            <FlatList
                data={appointments}
                keyExtractor={item => item._id}
                contentContainerStyle={{ padding: 18 }}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                            setRefreshing(true);
                            loadAppointments();
                        }}
                    />
                }
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Ionicons
                            name="calendar-outline"
                            size={75}
                            color="#94A3B8"
                        />
                        <Text style={styles.muted}>
                            Bạn chưa có phiếu hẹn nào
                        </Text>
                    </View>
                }
                renderItem={({ item }) => {
                    const status = STATUS[item.status] ||
                        ['Chưa xác định', '#64748B', '#F1F5F9'];

                    const doctor = item.doctorId || item.doctor || {};
                    const schedule = item.scheduleId || item.schedule || {};

                    return (
                        <View style={styles.card}>
                            <View style={styles.row}>
                                <Text style={styles.code}>
                                    PHIẾU KHÁM
                                </Text>

                                <View style={[
                                    styles.badge,
                                    { backgroundColor: status[2] }
                                ]}>
                                    <Text style={{
                                        color: status[1],
                                        fontWeight: 'bold',
                                        fontSize: 11
                                    }}>
                                        {status[0]}
                                    </Text>
                                </View>
                            </View>

                            <Text style={styles.doctor}>
                                {doctor.fullName || doctor.name || 'Bác sĩ'}
                            </Text>

                            <Text style={styles.muted}>
                                📅 Ngày khám: {
                                    schedule.date
                                        ? new Date(schedule.date)
                                            .toLocaleDateString('vi-VN')
                                        : 'Chưa xác định'
                                }
                            </Text>

                            <Text style={styles.muted}>
                                🕒 Giờ khám: {schedule.startTime || '--'}
                            </Text>

                            <Text style={styles.muted}>
                                📝 Lý do: {item.reason || 'Không có'}
                            </Text>

                            <View style={styles.queue}>
                                <Text style={styles.queueLabel}>
                                    SỐ THỨ TỰ KHÁM
                                </Text>

                                <Text style={styles.queueNumber}>
                                    {item.queueNumber ?? '--'}
                                </Text>
                            </View>

                            {item.status === 'pending' && (
                                <TouchableOpacity
                                    style={styles.cancel}
                                    onPress={() => cancelAppointment(item._id)}
                                >
                                    <Text style={styles.cancelText}>
                                        Hủy phiếu hẹn
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    );
                }}
            />
        </View>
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
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30
    },
    title: {
        fontSize: 28,
        fontWeight: '900',
        color: '#FFF'
    },
    subtitle: {
        color: '#CCFBF1',
        marginTop: 8
    },
    total: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF25',
        padding: 17,
        borderRadius: 16,
        marginTop: 20
    },
    totalText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 19,
        marginLeft: 12
    },
    card: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 23,
        marginBottom: 18,
        ...SHADOW
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    code: {
        color: '#0D9488',
        fontWeight: 'bold',
        fontSize: 12
    },
    badge: {
        padding: 9,
        borderRadius: 10
    },
    doctor: {
        fontSize: 21,
        fontWeight: 'bold',
        color: COLORS.text,
        marginVertical: 15
    },
    muted: {
        color: COLORS.muted,
        marginVertical: 5
    },
    queue: {
        backgroundColor: '#EFF6FF',
        padding: 20,
        borderRadius: 17,
        alignItems: 'center',
        marginTop: 18
    },
    queueLabel: {
        color: '#2563EB',
        fontSize: 12,
        fontWeight: 'bold'
    },
    queueNumber: {
        fontSize: 42,
        color: '#2563EB',
        fontWeight: '900',
        marginTop: 5
    },
    cancel: {
        backgroundColor: '#FEE2E2',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 15
    },
    cancelText: {
        color: '#DC2626',
        fontWeight: 'bold'
    },
    empty: {
        alignItems: 'center',
        marginTop: 80
    }
});