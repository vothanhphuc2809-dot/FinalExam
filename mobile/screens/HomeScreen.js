import React, { useEffect, useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    RefreshControl,
    Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import DoctorCard from '../components/DoctorCard';
import Loading from '../components/Loading';
import { COLORS, SHADOW } from '../constants/theme';

export default function HomeScreen({ navigation }) {
    const { user } = useAuth();

    const [specialties, setSpecialties] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    async function loadData() {
        try {
            const [s, d] = await Promise.all([
                api.get('/specialties'),
                api.get('/doctors')
            ]);

            setSpecialties(
                s.data.specialties || s.data.data || s.data
            );

            setDoctors(
                d.data.doctors || d.data.data || d.data
            );
        } catch (error) {
            Alert.alert(
                'Thông báo',
                'Không thể tải dữ liệu phòng khám'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    if (loading) return <Loading />;

    return (
        <ScrollView
            style={styles.container}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                        setRefreshing(true);
                        loadData();
                    }}
                />
            }
        >
            <View style={styles.header}>
                <View>
                    <Text style={styles.brand}>
                        PHÚC CLINIC
                    </Text>

                    <Text style={styles.subBrand}>
                        SMART HEALTH
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.profile}
                    onPress={() => navigation.navigate('Profile')}
                >
                    <Ionicons
                        name="person-circle-outline"
                        size={32}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.hero}>
                <Text style={styles.hello}>
                    Xin chào,
                </Text>

                <Text style={styles.userName}>
                    {user?.fullName || user?.name || 'Bạn'}!
                </Text>

                <Text style={styles.slogan}>
                    Sức khỏe của bạn là ưu tiên của chúng tôi.
                </Text>

                <Ionicons
                    name="fitness-outline"
                    size={85}
                    color="#FFFFFF40"
                    style={styles.heroIcon}
                />

                <TouchableOpacity
                    style={styles.heroButton}
                    onPress={() => navigation.navigate('Doctors')}
                >
                    <Text style={styles.heroButtonText}>
                        Đặt lịch khám ngay
                    </Text>

                    <Ionicons
                        name="arrow-forward"
                        size={18}
                        color="#0D9488"
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.title}>
                        Dịch vụ nhanh
                    </Text>
                </View>

                <View style={styles.quickRow}>
                    {[
                        ['calendar-outline', 'Đặt lịch', 'Doctors'],
                        ['clipboard-outline', 'Phiếu hẹn', 'Appointments'],
                        ['person-outline', 'Hồ sơ', 'Profile']
                    ].map(([icon, label, screen]) => (
                        <TouchableOpacity
                            key={screen}
                            style={styles.quickCard}
                            onPress={() => navigation.navigate(screen)}
                        >
                            <View style={styles.quickIcon}>
                                <Ionicons
                                    name={icon}
                                    size={27}
                                    color={COLORS.primary}
                                />
                            </View>

                            <Text style={styles.quickText}>
                                {label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.title}>
                    Chuyên khoa
                </Text>

                <View style={styles.grid}>
                    {specialties.map(item => (
                        <TouchableOpacity
                            key={item._id}
                            style={styles.specialtyCard}
                            onPress={() =>
                                navigation.navigate('Doctors', {
                                    specialtyId: item._id
                                })
                            }
                        >
                            <Text style={styles.specialtyIcon}>
                                {item.icon || '🩺'}
                            </Text>

                            <Text style={styles.specialtyName}>
                                {item.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.title}>
                        Bác sĩ nổi bật
                    </Text>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('Doctors')}
                    >
                        <Text style={styles.link}>
                            Xem tất cả
                        </Text>
                    </TouchableOpacity>
                </View>

                {doctors.slice(0, 5).map(doctor => (
                    <DoctorCard
                        key={doctor._id}
                        doctor={doctor}
                        onPress={() =>
                            navigation.navigate('DoctorDetail', {
                                doctor
                            })
                        }
                    />
                ))}

                <Text style={styles.footer}>
                    PHÚC CLINIC © 2026
                </Text>

                <Text style={styles.footer}>
                    Phát triển bởi Võ Thành Phúc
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
        paddingHorizontal: 22,
        paddingTop: 50,
        paddingBottom: 25,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    brand: {
        color: '#FFFFFF',
        fontSize: 25,
        fontWeight: '900'
    },
    subBrand: {
        color: '#99F6E4',
        letterSpacing: 4,
        fontSize: 11,
        marginTop: 4
    },
    profile: {
        backgroundColor: '#FFFFFF25',
        padding: 9,
        borderRadius: 18
    },
    hero: {
        margin: 18,
        padding: 24,
        borderRadius: 28,
        backgroundColor: '#2563EB',
        overflow: 'hidden',
        ...SHADOW
    },
    hello: {
        color: '#DBEAFE',
        fontSize: 16
    },
    userName: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '900',
        marginTop: 5
    },
    slogan: {
        color: '#DBEAFE',
        fontSize: 13,
        marginTop: 10,
        maxWidth: '80%'
    },
    heroIcon: {
        position: 'absolute',
        right: 10,
        top: 20
    },
    heroButton: {
        backgroundColor: '#FFFFFF',
        padding: 13,
        borderRadius: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 25
    },
    heroButtonText: {
        color: '#0D9488',
        fontWeight: 'bold'
    },
    content: {
        paddingHorizontal: 18
    },
    title: {
        fontSize: 21,
        fontWeight: '800',
        color: COLORS.text,
        marginVertical: 15
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    quickRow: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    quickCard: {
        width: '31%',
        padding: 13,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        alignItems: 'center',
        ...SHADOW
    },
    quickIcon: {
        padding: 13,
        backgroundColor: '#CCFBF1',
        borderRadius: 16
    },
    quickText: {
        fontWeight: '600',
        color: COLORS.text,
        marginTop: 10
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between'
    },
    specialtyCard: {
        width: '48%',
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 22,
        marginBottom: 13,
        alignItems: 'center',
        ...SHADOW
    },
    specialtyIcon: {
        fontSize: 34
    },
    specialtyName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text,
        marginTop: 10
    },
    link: {
        color: COLORS.primary,
        fontWeight: '600'
    },
    footer: {
        color: COLORS.muted,
        textAlign: 'center',
        fontSize: 12,
        marginVertical: 8
    }
});