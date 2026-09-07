import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../constants/theme';
import ScreenHeader from '../components/ScreenHeader';
import CTAButton from '../components/CTAButton';

function ServiceDetailRow({ icon, label, value }) {
  return (
    <View style={styles.detailRow}>
      <Ionicons name={icon} size={15} color={colors.accent} />
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

export default function ServicesScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="Our Services"
        subtitle="Join us every Sunday for worship, prayer, and God's Word."
      />

      {/* Sunday Service */}
      <View style={styles.servicesSection}>
        <View style={styles.serviceCard}>
          <View style={[styles.serviceIconWrap, { backgroundColor: '#EDF5FC' }]}>
            <Ionicons name="business" size={26} color={colors.primaryMid} />
          </View>
          <Text style={styles.serviceTitle}>Sunday Morning Service</Text>
          <Text style={styles.serviceDesc}>
            All welcome. Join us for a time of worship, prayer, and the preaching of God's Word. Our worship is a blend of traditional and contemporary songs.
          </Text>
          <ServiceDetailRow icon="time" label="Time" value="Every Sunday at 09:30 AM" />
          <ServiceDetailRow icon="location" label="Address" value="41 Cape Road, Gqeberha" />
          <ServiceDetailRow icon="time" label="Duration" value="Approximately 1.5 hours" />
          <ServiceDetailRow icon="shirt" label="Dress" value="Come as you are — smart casual" />
        </View>

        {/* Trinity Kidz */}
        <View style={styles.serviceCard}>
          <View style={[styles.serviceIconWrap, { backgroundColor: '#FEF5E7' }]}>
            <Ionicons name="people" size={26} color={colors.accent} />
          </View>
          <Text style={styles.serviceTitle}>Trinity Kidz Church</Text>
          <Text style={styles.serviceDesc}>
            Our Children's Church runs during the Sunday service for children aged 2–13. A safe, fun environment where kids learn about God through stories, crafts, and activities.
          </Text>
          <ServiceDetailRow icon="time" label="Time" value="Every Sunday at 09:30 AM" />
          <ServiceDetailRow icon="location" label="Location" value="Trinity Hall (during service)" />
          <ServiceDetailRow icon="people" label="Ages" value="2 to 13 years old" />
          <ServiceDetailRow icon="shield-checkmark" label="Safety" value="Supervised by vetted leaders" />
        </View>
      </View>

      {/* Welcome Banner */}
      <View style={styles.welcomeBanner}>
        <View style={styles.welcomeBannerContent}>
          <Text style={styles.welcomeBannerLabel}>FIRST TIME?</Text>
          <Text style={styles.welcomeBannerTitle}>
            We can't wait to{'\n'}meet you this Sunday
          </Text>
          <Text style={styles.welcomeBannerDesc}>
            Whether you've been attending church for years or have never stepped inside one, you are welcome here. Come as you are.
          </Text>
          <CTAButton
            title="Get Directions"
            icon="navigate"
            onPress={() => Linking.openURL('https://maps.google.com/?q=41+Cape+Road+Gqeberha')}
          />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerCopy}>© 2026 Trinity Baptist Church. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.warmWhite,
  },
  servicesSection: {
    paddingVertical: 48,
    paddingHorizontal: spacing.lg,
    gap: 24,
  },
  serviceCard: {
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: 28,
  },
  serviceIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  serviceTitle: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 20,
    color: colors.primary,
    marginBottom: 10,
  },
  serviceDesc: {
    ...typography.body,
    fontSize: 13.5,
    marginBottom: 18,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 10,
  },
  detailLabel: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 13,
    color: colors.primary,
    minWidth: 72,
  },
  detailValue: {
    ...typography.body,
    fontSize: 13,
    flex: 1,
  },
  // Welcome Banner
  welcomeBanner: {
    backgroundColor: colors.primary,
    paddingVertical: 56,
    paddingHorizontal: spacing.lg,
  },
  welcomeBannerContent: {},
  welcomeBannerLabel: {
    ...typography.headingSm,
    color: colors.accent,
    marginBottom: 10,
  },
  welcomeBannerTitle: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 26,
    color: colors.cream,
    lineHeight: 32,
    marginBottom: 12,
  },
  welcomeBannerDesc: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 14.5,
    lineHeight: 22,
    marginBottom: 28,
  },
  footer: {
    backgroundColor: colors.primary,
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerCopy: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.3)',
  },
});
