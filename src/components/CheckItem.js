import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../constants/theme';

export default function CheckItem({ text }) {
  return (
    <View style={styles.row}>
      <Ionicons name="checkmark-circle" size={20} color={colors.sage} style={styles.icon} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  icon: {
    marginRight: 10,
  },
  text: {
    ...typography.body,
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
});
