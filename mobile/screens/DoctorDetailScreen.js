import React from 'react';

import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOW } from '../constants/theme';

export default function DoctorDetailScreen({ route, navigation }) {
    const { doctor } = route.params;

    const name = doctor.fullName || doctor.name;

    const specialty =
        doctor.specialtyId?.name ||
        doctor.specialty?.name ||
        'Chuyên khoa';

    const fee = doctor.fee || doctor.consultationFee || 0;

    return (
        <View style={styles.container}>
            <ScrollView>
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.back}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons
                            name="arrow-back"
                            size={25}
                            color="#FFFFFF"
                        />
                    </TouchableOpacity>

                    <View style={styles.avatar}>
                        <Ionicons
                            name="person"
                            size={75}
                            color="#0D9488"
                        />
                    </View>

                    <Text style={styles.name}>
                        {name}
                    </Text>

                    <Text style={styles.specialty}>
                        {specialty}
                    </Text>
                </View>

                <View style={styles.content}>
                    <View style={styles.stats}>
                        <View style={styles.statCard}>
                            <Ionicons
                                name="ribbon-outline"
                                size={30}
                                color="#2563EB"
                            />

                            <Text style={styles.statValue}>
                                {doctor.experience || 0} năm
                            </Text>

                            <Text style={styles.statLabel}>
                                Kinh nghiệm
                            </Text>
                        </View>

                        <View style={styles.statCard}>
                            <Ionicons
                                name="wallet-outline"
                                size={30}
                                color="#0D9488"
                            />

                            <Text style={styles.statValue}>
                                {Number(fee).toLocaleString('vi-VN')} đ
                            </Text>

                            <Text style={styles.statLabel}>
                                Phí khám
                            </Text>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.title}>
                            Giới thiệu bác sĩ
                        </Text>

                        <Text style={styles.description}>
                            {doctor.bio ||
                             doctor.description ||
                             'Chưa có thông tin giới thiệu.'}
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.title}>
                            Thông tin phòng khám
                        </Text>

                        <Text style={styles.description}>
                            PHÚC CLINIC - SMART HEALTH
                        </Text>

                        <Text style={styles.description}>
                            Vui lòng chọn lịch khám còn trống
                            để đặt lịch với bác sĩ.
                        </Text>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.bottom}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() =>
                        navigation.navigate('Booking', {
                            doctor
                        })
                    }
                >
                    <Ionicons
                        name="calendar-outline"
                        size={24}
                        color="#FFFFFF"
                    />

                    <Text style={styles.buttonText}>
                        ĐẶT LỊCH KHÁM
                    </Text>
                </TouchableOpacity>
            </View>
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
        paddingTop: 50,
        paddingBottom: 45,
        alignItems: 'center',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40
    },
    back: {
        alignSelf: 'flex-start',
        backgroundColor: '#FFFFFF25',
        padding: 10,
        borderRadius: 15
    },
    avatar: {
        width: 135,
        height: 135,
        borderRadius: 40,
        backgroundColor: '#CCFBF1',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20
    },
    name: {
        fontSize: 27,
        color: '#FFFFFF',
        fontWeight: '900',
        textAlign: 'center'
    },
    specialty: {
        color: '#CCFBF1',
        fontSize: 16,
        marginTop: 10
    },
    content: {
        padding: 20
    },
    stats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 18
    },
    statCard: {
        width: '48%',
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 22,
        alignItems: 'center',
        ...SHADOW
    },
    statValue: {
        color: COLORS.text,
        fontSize: 19,
        fontWeight: 'bold',
        marginTop: 12
    },
    statLabel: {
        color: COLORS.muted,
        fontSize: 13,
        marginTop: 7
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 22,
        marginBottom: 18,
        ...SHADOW
    },
    title: {
        color: COLORS.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 12
    },
    description: {
        color: COLORS.muted,
        lineHeight: 24,
        fontSize: 15
    },
    bottom: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        paddingBottom: 30
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 18,
        borderRadius: 17,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    }
});