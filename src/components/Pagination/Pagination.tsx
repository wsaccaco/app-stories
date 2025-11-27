import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { appTypography } from '../../theme/theme';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onGoToPrevPage?: () => void;
  onGoToNextPage?: () => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onGoToPrevPage,
  onGoToNextPage,
}: PaginationProps) {
  const { colors } = useTheme();
  const initialPage = currentPage === 0;

  return (
    <View style={[styles.wrap]}>
      <TouchableOpacity onPress={onGoToPrevPage} disabled={initialPage}>
        <Ionicons
          name="arrow-back-circle-sharp"
          size={40}
          color={initialPage ? colors.border : colors.primary}
        />
      </TouchableOpacity>

      <View style={styles.container}>
        <Text style={[appTypography.body, styles.text, { color: colors.text }]}>
          Página {currentPage + 1} de {totalPages}
        </Text>
      </View>

      <TouchableOpacity onPress={onGoToNextPage} disabled={currentPage === totalPages}>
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
  },
});
