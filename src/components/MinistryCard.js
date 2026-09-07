import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../constants/theme';

export default function MinistryCard({ title, schedule, description, contact }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>{schedule}</Text>
      </View>
      <Text style={styles.desc}>{description}</Text>
      {contact && (
        <View style={styles.contactRow}>
          <Text style={styles.contact}>{contact}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.warmWhite,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: 22,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.headingMd,
    fontSize: 18,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  meta: {
    ...typography.small,
    fontWeight: '600',
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontSize: 11,
  },
  desc: {
    ...typography.body,
    fontSize: 13.5,
    lineHeight: 20,
    marginBottom: 10,
  },
  contactRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
    marginTop: 4,
  },
  contact: {
    ...typography.small,
    fontSize: 12,
    color: colors.textMuted,
  },
});
