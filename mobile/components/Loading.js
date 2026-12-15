import React from 'react';
import {
    View,
    Text,
    ActivityIndicator,
    StyleSheet
} from 'react-native';

import { COLORS } from '../constants/theme';

export default function Loading() {
    return (
        <View style={styles.container}>
            <ActivityIndicator
                size="large"
                color={COLORS.primary}
            />

            <Text style={styles.title}>
                PHÚC CLINIC
            </Text>

            <Text style={styles.text}>
                Đang tải dữ liệu...
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginTop: 20
    },
    text: {
        fontSize: 15,
        color: COLORS.muted,
        marginTop: 10
    }
});