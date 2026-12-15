import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOW } from '../constants/theme';

export default function DoctorCard({ doctor, onPress }) {
    const specialty =
        doctor.specialtyId?.name ||
        doctor.specialty?.name ||
        'Chuyên khoa';

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={styles.avatar}>
                <Ionicons
                    name="person"
                    size={35}
                    color={COLORS.primary}
                />
            </View>

            <View style={styles.info}>
                <Text style={styles.name}>
                    {doctor.fullName || doctor.name}
                </Text>

                <Text style={styles.specialty}>
                    {specialty}
                </Text>

                <Text style={styles.experience}>
                    {doctor.experience || 0} năm kinh nghiệm
                </Text>

                <Text style={styles.price}>
                    {Number(
                        doctor.fee || doctor.consultationFee || 0
                    ).toLocaleString('vi-VN')} đ
                </Text>
            </View>

            <View style={styles.arrow}>
                <Ionicons
                    name="chevron-forward"
                    size={22}
                    color={COLORS.secondary}
                />
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 22,
        marginBottom: 14,
        ...SHADOW
    },
    avatar: {
        width: 75,
        height: 85,
        borderRadius: 20,
        backgroundColor: '#CCFBF1',
        justifyContent: 'center',
        alignItems: 'center'
    },
    info: {
        flex: 1,
        marginLeft: 14
    },
    name: {
        fontSize: 17,
        fontWeight: 'bold',
        color: COLORS.text
    },
    specialty: {
        color: COLORS.primary,
        marginTop: 5,
        fontWeight: '600'
    },
    experience: {
        color: COLORS.muted,
        fontSize: 12,
        marginTop: 5
    },
    price: {
        color: COLORS.secondary,
        fontWeight: 'bold',
        fontSize: 16,
        marginTop: 8
    },
    arrow: {
        padding: 7,
        backgroundColor: '#EFF6FF',
        borderRadius: 12
    }
});