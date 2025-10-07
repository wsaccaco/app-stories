import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { appTypography } from "../../theme/theme";
import {Ionicons} from "@expo/vector-icons";

export interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onGoToPrevPage?: () => void;
    onGoToNextPage?: () => void;
}

export default function Pagination({ currentPage, totalPages, onGoToPrevPage, onGoToNextPage }: PaginationProps) {
    const { colors } = useTheme();
    const initialPage = currentPage === 1;

    return (
        <View style={[styles.wrap]}>
            <TouchableOpacity
                onPress={onGoToPrevPage}
                disabled={initialPage}
            >
                <Ionicons
                    name="arrow-back-circle-sharp"
                    size={40}
                    color={initialPage ? colors.border : colors.primary}
                />
            </TouchableOpacity>

            <View style={styles.container}>
                <Text style={[appTypography.body, styles.text, { color: colors.text }]}>
                    Página {currentPage} de {totalPages}
                </Text>
            </View>

            <TouchableOpacity
                onPress={onGoToNextPage}
                disabled={currentPage === totalPages}
            >
                <Ionicons
                    name="arrow-forward-circle-sharp"
                    size={40}
                    color={currentPage === totalPages ? colors.border : colors.primary}
                />
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 14,
        opacity: 0.7,
    },
    wrap: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
    }
});