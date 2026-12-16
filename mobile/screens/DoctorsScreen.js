import React, { useEffect, useState } from 'react';

import {
    View,
    Text,
    TextInput,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import DoctorCard from '../components/DoctorCard';
import Loading from '../components/Loading';
import { COLORS } from '../constants/theme';

export default function DoctorsScreen({ navigation, route }) {
    const [doctors, setDoctors] = useState([]);
    const [keyword, setKeyword] = useState('');
    const [loading, setLoading] = useState(true);

    const [specialtyId, setSpecialtyId] = useState(
        route.params?.specialtyId || null
    );

    useEffect(() => {
        setSpecialtyId(route.params?.specialtyId || null);
    }, [route.params?.specialtyId]);

    async function loadDoctors() {
        try {
            const response = await api.get('/doctors');

            setDoctors(
                response.data.doctors ||
                response.data.data ||
                response.data
            );
        } catch (error) {
            Alert.alert(
                'Lỗi',
                'Không thể tải danh sách bác sĩ'
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadDoctors();
    }, []);

    const filtered = doctors.filter(doctor => {
        const name = doctor.fullName || doctor.name || '';

        const specialty =
            doctor.specialtyId?.name ||
            doctor.specialty?.name ||
            '';

        const id =
            doctor.specialtyId?._id ||
            doctor.specialty?._id ||
            doctor.specialtyId;

        const matchKeyword =
            (name + ' ' + specialty)
                .toLowerCase()
                .includes(keyword.toLowerCase());

        const matchSpecialty =
            !specialtyId ||
            String(id) === String(specialtyId);

        return matchKeyword && matchSpecialty;
    });

    if (loading) return <Loading />;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Đội ngũ bác sĩ
                </Text>

                <Text style={styles.subtitle}>
                    Tận tâm - Chuyên nghiệp - Uy tín
                </Text>

                <View style={styles.search}>
                    <Ionicons
                        name="search-outline"
                        size={24}
                        color="#0D9488"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Tìm tên bác sĩ, chuyên khoa..."
                        value={keyword}
                        onChangeText={setKeyword}
                    />

                    {keyword !== '' && (
                        <TouchableOpacity
                            onPress={() => setKeyword('')}
                        >
                            <Ionicons
                                name="close-circle"
                                size={22}
                                color="#64748B"
                            />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <View style={styles.content}>
                {specialtyId && (
                    <TouchableOpacity
                        style={styles.filter}
                        onPress={() => setSpecialtyId(null)}
                    >
                        <Text style={styles.filterText}>
                            Bỏ lọc chuyên khoa ×
                        </Text>
                    </TouchableOpacity>
                )}

                <Text style={styles.count}>
                    Tìm thấy {filtered.length} bác sĩ
                </Text>

                <FlatList
                    data={filtered}
                    keyExtractor={item => item._id}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <DoctorCard
                            doctor={item}
                            onPress={() =>
                                navigation.navigate('DoctorDetail', {
                                    doctor: item
                                })
                            }
                        />
                    )}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Ionicons
                                name="search-outline"
                                size={65}
                                color="#94A3B8"
                            />

                            <Text style={styles.emptyText}>
                                Không tìm thấy bác sĩ phù hợp
                            </Text>
                        </View>
                    }
                />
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
        padding: 22,
        paddingTop: 55,
        paddingBottom: 28,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30
    },
    title: {
        color: '#FFFFFF',
        fontSize: 29,
        fontWeight: '900'
    },
    subtitle: {
        color: '#CCFBF1',
        marginTop: 8
    },
    search: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        marginTop: 22
    },
    input: {
        flex: 1,
        paddingVertical: 15,
        paddingHorizontal: 10
    },
    content: {
        flex: 1,
        padding: 18
    },
    count: {
        color: COLORS.muted,
        fontWeight: '600',
        marginBottom: 18
    },
    filter: {
        backgroundColor: '#CCFBF1',
        padding: 12,
        borderRadius: 12,
        marginBottom: 12
    },
    filterText: {
        color: '#0F766E',
        fontWeight: 'bold'
    },
    empty: {
        alignItems: 'center',
        paddingTop: 70
    },
    emptyText: {
        color: COLORS.muted,
        marginTop: 20
    }
});