import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

export default function SectionTitle({ label, title, subtitle, centered = true }) {
  return (
    <View style={[styles.container, centered && styles.centered]}>
      {label && <Text style={styles.label}>{label}</Text>}
      {title && <Text style={[styles.title, centered && styles.titleCentered]}>{title}</Text>}
      {subtitle && <Text style={[styles.subtitle, centered && styles.subtitleCentered]}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  centered: {
    alignItems: 'center',
  },
  label: {
    ...typography.headingSm,
    marginBottom: 8,
    textAlign: 'center',
  },
  title: {
    ...typography.headingLg,
    marginBottom: 10,
  },
  titleCentered: {
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    maxWidth: 380,
  },
  subtitleCentered: {
    textAlign: 'center',
    alignSelf: 'center',
  },
});
