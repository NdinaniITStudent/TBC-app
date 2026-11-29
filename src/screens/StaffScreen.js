import React from 'react';
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../constants/theme';
import ScreenHeader from '../components/ScreenHeader';
import SectionTitle from '../components/SectionTitle';
import CTAButton from '../components/CTAButton';

const education = [
  "Licentiate in Theology (Cum Laude) — Cape Town Baptist Seminary, 1996",
  "M.Th. — University of Pretoria / CTBS, 2004",
  "PhD Practical Theology — University of Pretoria / CTBS, 2012",
  "Marisa — Currently studying through SATS & BTC",
];

const leaderImages = {
  'Deacon Board': { source: require('../assets/images/staff-group.jpg'), resizeMode: 'cover' },
  'Worship & Media': { source: require('../assets/images/media-team.jpg'), resizeMode: 'cover' },
  'Fellowship & Hospitality': { source: require('../assets/images/fellowship.jpg'), resizeMode: 'cover' },
  'Communion & Care': { source: require('../assets/images/communion.jpg'), resizeMode: 'cover' },
};

const leaders = [
  {
    title: 'Deacon Board',
    role: 'Serving together',
    desc: 'Our deacons oversee finance, property, benevolence, and practical ministry coordination. They meet monthly with the elders. (Individual photos & bios coming soon)',
  },
  {
    title: 'Worship & Media',
    role: 'Lucretia (Worship) / Afikile (Media)',
    desc: 'Leading our sung worship and technical production. Always looking for musicians, singers, and tech-savvy volunteers.',
  },
  {
    title: 'Fellowship & Hospitality',
    role: 'Jackie & team',
    desc: 'Sunday tea/coffee, funeral catering, church lunches, and special events. The ministry of presence and a good biscuit.',
  },
  {
    title: 'Communion & Care',
    role: 'Pat & helpers',
    desc: "Monthly Lord's Supper preparation, hospital visitation, and practical care for those in need.",
  },
];

export default function StaffScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="Our Staff"
        subtitle="Elders, deacons, and staff who shepherd this flock."
      />

      {/* Senior Pastor */}
      <View style={styles.pastorSection}>
        <View style={styles.pastorCard}>
          <Image
            source={require('../assets/images/pastor-brett-marisa.jpg')}
            style={styles.pastorImage}
            resizeMode="cover"
          />
          <Text style={styles.pastorLabel}>SENIOR PASTOR</Text>
          <Text style={styles.pastorTitle}>Pastor Dr. Brett Smitsdorff</Text>
          <Text style={styles.pastorRole}>Senior Pastor (since February 2024)</Text>
          <Text style={styles.pastorBody}>
            Brett and Marisa joined Trinity in February 2024 after 15 years at Randfontein Baptist Church. They began ministry together in 1995 as youth leaders at Milnerton Baptist Church while Brett studied at Cape Town Baptist Seminary — starting a youth ministry from scratch through street evangelism.
          </Text>
          <Text style={styles.pastorBody}>
            They served as the pastoral couple at Mthatha Baptist Church before moving to Randfontein. Brett's passion is expository preaching that feeds the flock and reaches the lost. Marisa leads Children's Ministry with creativity and theological care.
          </Text>
          <Text style={styles.pastorBody}>
            They have three sons (the youngest finished matric in 2022) and a growing collection of grandchildren.
          </Text>

          <Text style={styles.eduLabel}>EDUCATION</Text>
          {education.map((item, i) => (
            <View key={i} style={styles.eduItem}>
              <Text style={styles.eduDot}>•</Text>
              <Text style={styles.eduText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Leaders */}
      <View style={styles.leadersSection}>
        <SectionTitle
          label="SERVANT-LEADERS"
          title="Deacons & Ministry Leaders"
          subtitle="Entrusted with the practical care of the church."
        />
        {leaders.map((leader, i) => (
          <View key={i} style={styles.leaderCard}>
            <Image
              source={leaderImages[leader.title].source}
              style={styles.leaderImage}
              resizeMode={leaderImages[leader.title].resizeMode}
            />
            <View style={styles.leaderBody}>
              <Text style={styles.leaderTitle}>{leader.title}</Text>
              <Text style={styles.leaderRole}>{leader.role}</Text>
              <Text style={styles.leaderDesc}>{leader.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Want to Serve */}
      <View style={styles.serveSection}>
        <View style={styles.serveCard}>
          <Text style={styles.serveLabel}>GET INVOLVED</Text>
          <Text style={styles.serveTitle}>Want to Serve?</Text>
          <Text style={styles.serveDesc}>
            Every member has a gift. If you're a member of Trinity and want to explore serving, speak to Pastor Brett after a service or contact the office.
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Contact')}
            activeOpacity={0.7}
          >
            <Text style={styles.serveLink}>Contact the Office →</Text>
          </TouchableOpacity>
          <Text style={styles.serveNote}>
            Not a member yet? Start with a Connect Group or the membership class (run annually).
          </Text>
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
  // Pastor
  pastorSection: {
    backgroundColor: colors.warmWhite,
    paddingVertical: 48,
    paddingHorizontal: spacing.lg,
  },
  pastorCard: {},
  pastorImage: {
    height: 280,
    borderRadius: borderRadius.xl,
    width: '100%',
    marginBottom: 24,
  },
  pastorLabel: {
    ...typography.headingSm,
    marginBottom: 6,
  },
  pastorTitle: {
    ...typography.headingLg,
    marginBottom: 6,
  },
  pastorRole: {
    fontFamily: 'Outfit_500Medium',
    fontSize: 15,
    color: colors.primary,
    marginBottom: 16,
  },
  pastorBody: {
    ...typography.body,
    fontSize: 14,
    marginBottom: 10,
  },
  eduLabel: {
    ...typography.headingSm,
    marginTop: 24,
    marginBottom: 12,
  },
  eduItem: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomStyle: 'dotted',
    borderBottomColor: colors.border,
    gap: 10,
  },
  eduDot: {
    color: colors.accent,
    fontWeight: '700',
    fontSize: 18,
  },
  eduText: {
    ...typography.body,
    fontSize: 13.5,
    flex: 1,
  },
  // Leaders
  leadersSection: {
    backgroundColor: colors.cream,
    paddingVertical: 48,
    paddingHorizontal: spacing.lg,
    gap: 16,
  },
  leaderCard: {
    backgroundColor: colors.warmWhite,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  leaderImage: {
    height: 140,
    width: '100%',
    backgroundColor: colors.warmWhite,
  },
  leaderBody: {
    padding: 20,
  },
  leaderTitle: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 17,
    color: colors.primary,
    marginBottom: 3,
  },
  leaderRole: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 8,
  },
  leaderDesc: {
    ...typography.body,
    fontSize: 13,
    lineHeight: 19,
  },
  // Serve
  serveSection: {
    backgroundColor: colors.primary,
    paddingVertical: 48,
    paddingHorizontal: spacing.lg,
  },
  serveCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: borderRadius.lg,
    padding: 32,
    alignItems: 'center',
  },
  serveLabel: {
    ...typography.headingSm,
    color: colors.accent,
    marginBottom: 10,
  },
  serveTitle: {
    ...typography.headingLg,
    color: colors.cream,
    marginBottom: 12,
    textAlign: 'center',
  },
  serveDesc: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14.5,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 14,
  },
  serveLink: {
    color: colors.accent,
    fontWeight: '600',
    fontSize: 15,
    marginBottom: 12,
  },
  serveNote: {
    fontSize: 12.5,
    color: 'rgba(255,255,255,0.45)',
    textAlign: 'center',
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
