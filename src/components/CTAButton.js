import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../constants/theme';

export default function CTAButton({ title, icon, onPress, variant = 'primary', style }) {
  const isPrimary = variant === 'primary';
  return (
    <TouchableOpacity
      style={[styles.btn, isPrimary ? styles.primary : styles.outline, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {icon && (
        <Ionicons name={icon} size={16} color={isPrimary ? colors.white : colors.primary} />
      )}
      <Text style={[styles.text, isPrimary ? styles.textPrimary : styles.textOutline]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: borderRadius.md,
    gap: 8,
  },
  primary: {
    backgroundColor: colors.accent,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  text: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 14,
    letterSpacing: 0.1,
  },
  textPrimary: {
    color: colors.cream,
  },
  textOutline: {
    color: colors.primary,
  },
});
