import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  Dimensions,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../constants/theme';
import ServiceCard from '../components/ServiceCard';
import CheckItem from '../components/CheckItem';
import CTAButton from '../components/CTAButton';
import SectionTitle from '../components/SectionTitle';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <ImageBackground
        source={require('../assets/hero-bg.jpg')}
        style={styles.hero}
        resizeMode="cover"
      >
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <View style={styles.heroBadge}>
            <Ionicons name="moon" size={14} color={colors.accent} />
            <Text style={styles.heroBadgeText}>Est. 1959 — Gqeberha, South Africa</Text>
          </View>
          <Text style={styles.heroTitle}>
            Knowing Jesus{'\n'}and <Text style={styles.heroItalic}>Making Him Known</Text>
          </Text>
          <Text style={styles.heroDesc}>
            A warm, welcoming church community where you can grow in faith, find belonging, and discover purpose.
          </Text>
          <View style={styles.heroButtons}>
            <CTAButton
              title="Service Times"
              icon="time"
              onPress={() => navigation.navigate('Services')}
            />
            <CTAButton
              title="Our Story"
              icon="arrow-forward"
              variant="outline"
              onPress={() => navigation.navigate('About')}
              style={{ borderColor: 'rgba(255,255,255,0.25)' }}
            />
          </View>
        </View>
      </ImageBackground>

      {/* Service Times Row */}
      <View style={styles.serviceRow}>
        <ServiceCard
          icon="time"
          iconBg="#EDF5FC"
          iconColor={colors.primaryMid}
          title="Sunday Service"
          description="Worship, prayer, and God's Word"
          tag="Every Sunday · 09:30"
        />
        <ServiceCard
          icon="people"
          iconBg="#FEF5E7"
          iconColor={colors.accent}
          title="Trinity Kidz"
          description="Children's Church, ages 2–13"
          tag="During Sunday Service"
        />
        <ServiceCard
          icon="location"
          iconBg="#EDF7EE"
          iconColor={colors.sage}
          title="Find Us"
          description="41 Cape Road, Gqeberha"
          tag="Port Elizabeth, SA"
        />
      </View>

      {/* Welcome */}
      <View style={styles.welcomeSection}>
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeLeft}>
            <Text style={styles.welcomeLabel}>WELCOME</Text>
            <Text style={styles.welcomeTitle}>
              A place to belong,{'\n'}grow, and serve
            </Text>
            <Text style={styles.welcomeBody}>
              You are welcome to join us every Sunday morning for the worship service at 09h30. Our worship is a blend of traditional and contemporary, and our goal is to help you grow in a personal relationship with Jesus and His people.
            </Text>
            <Text style={styles.welcomeBody}>
              We also have <Text style={{ fontWeight: '600', color: colors.text }}>Trinity Children's Church</Text> during the service for children aged 2–13, and a <Text style={{ fontWeight: '600', color: colors.text }}>Toddler Zone</Text> for mothers with babies.
            </Text>
            <View style={styles.checklist}>
              <CheckItem text="Friendly, welcoming community" />
              <CheckItem text="Traditional & contemporary worship" />
              <CheckItem text="Children's Church & Toddler Zone" />
              <CheckItem text="All ages and backgrounds welcome" />
            </View>
          </View>
          <View style={styles.welcomeRight}>
            <Image
              source={require('../assets/images/church-interior.jpg')}
              style={styles.welcomeImage}
              resizeMode="cover"
            />
            <View style={styles.welcomeFloat}>
              <Text style={styles.welcomeFloatNum}>65+</Text>
              <Text style={styles.welcomeFloatLabel}>Years of Ministry</Text>
            </View>
          </View>
        </View>
      </View>

      {/* About Preview */}
      <View style={styles.aboutSection}>
        <View style={styles.aboutCard}>
          <View style={styles.aboutLeft}>
            <Text style={styles.aboutLabel}>OUR STORY</Text>
            <Text style={styles.aboutTitle}>
              Rooted in faith,{'\n'}reaching the city
            </Text>
            <Text style={styles.aboutBody}>
              At Trinity we have a great passion and desire to know Jesus in the truest and fullest sense. We are convinced that knowing Him should move one into making Him known to others as well.
            </Text>
            <Text style={styles.aboutBody}>
              The present church came into being on 11 February 1959 as an amalgamation of Queen Street Baptist and Cape Road Baptist churches. The pitched roof was designed to mimic two praying hands.
            </Text>
            <TouchableOpacity
              style={styles.aboutLink}
              onPress={() => navigation.navigate('About')}
              activeOpacity={0.7}
            >
              <Text style={styles.aboutLinkText}>Read Our Full Story</Text>
              <Ionicons name="arrow-forward" size={14} color={colors.accent} />
            </TouchableOpacity>
          </View>
          <View style={styles.aboutRight}>
            <Image
              source={require('../assets/images/people.jpg')}
              style={styles.aboutImage}
              resizeMode="cover"
            />
            <View style={styles.aboutStats}>
              <View style={styles.aboutStat}>
                <Text style={styles.aboutStatNum}>1959</Text>
                <Text style={styles.aboutStatLabel}>Established</Text>
              </View>
              <View style={styles.aboutStat}>
                <Text style={styles.aboutStatNum}>150+</Text>
                <Text style={styles.aboutStatLabel}>Members</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Ministries Preview */}
      <View style={styles.ministriesSection}>
        <SectionTitle
          label="WHAT WE OFFER"
          title="Ministries for the whole family"
          subtitle="From children to seniors, there's a place for everyone at Trinity."
        />
        <View style={styles.ministryCards}>
          <View style={styles.ministryCard}>
            <View style={[styles.ministryIconWrap, { backgroundColor: '#FEF5E7' }]}>
              <Ionicons name="heart-handshake" size={24} color={colors.accent} />
            </View>
            <Text style={styles.ministryCardTitle}>Family Ministries</Text>
            <Text style={styles.ministryCardDesc}>
              Trinity Kidz, Lite4Life youth, Young Adults, Ladies, and Men's ministry.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Ministries')}
              activeOpacity={0.7}
            >
              <Text style={styles.ministryCardLink}>Explore →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.ministryCard}>
            <View style={[styles.ministryIconWrap, { backgroundColor: '#EDF5FC' }]}>
              <Ionicons name="book" size={24} color={colors.primaryMid} />
            </View>
            <Text style={styles.ministryCardTitle}>Church Ministries</Text>
            <Text style={styles.ministryCardDesc}>
              Prayer meetings, Bible studies, Connect Groups, and worship team.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Ministries')}
              activeOpacity={0.7}
            >
              <Text style={styles.ministryCardLink}>Explore →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.ministryCard}>
            <View style={[styles.ministryIconWrap, { backgroundColor: '#EDF7EE' }]}>
              <Ionicons name="globe" size={24} color={colors.sage} />
            </View>
            <Text style={styles.ministryCardTitle}>Missions & Outreach</Text>
            <Text style={styles.ministryCardDesc}>
              Local and global missions, Wayside Pulpit, and community service.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Ministries')}
              activeOpacity={0.7}
            >
              <Text style={styles.ministryCardLink}>Explore →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* CTA Banner */}
      <View style={styles.ctaBanner}>
        <Text style={styles.ctaTitle}>Come worship with us this Sunday</Text>
        <Text style={styles.ctaDesc}>
          We would love to welcome you and your family. Services start at 09:30 AM.
        </Text>
        <CTAButton
          title="Get Directions"
          icon="location"
          onPress={() => Linking.openURL('https://maps.google.com/?q=41+Cape+Road+Gqeberha')}
        />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerTop}>
          <Text style={styles.footerName}>Trinity Baptist Church</Text>
          <Text style={styles.footerTagline}>
            Knowing Jesus and making Him known. A warm, welcoming Baptist church community in Gqeberha since 1959.
          </Text>
          <View style={styles.footerSocials}>
            <TouchableOpacity
              style={styles.socialBtn}
              onPress={() => Linking.openURL('https://www.facebook.com/trinitybaptistpe/')}
            >
              <Ionicons name="logo-facebook" size={16} color={colors.cream} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialBtn}
              onPress={() => Linking.openURL('https://www.instagram.com/trinitybaptist_pe/')}
            >
              <Ionicons name="logo-instagram" size={16} color={colors.cream} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialBtn}
              onPress={() => Linking.openURL('https://www.youtube.com/channel/UCohNelSMuutjLBL9RXueH2Q/featured')}
            >
              <Ionicons name="logo-youtube" size={16} color={colors.cream} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.footerBottom}>
          <Text style={styles.footerCopy}>© 2026 Trinity Baptist Church. All rights reserved.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.warmWhite,
  },
  // Hero
  hero: {
    height: Dimensions.get('window').height * 0.85,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(27,58,75,0.85)',
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    paddingTop: 60,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 100,
    paddingHorizontal: 18,
    paddingVertical: 9,
    marginBottom: 28,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  heroBadgeText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  heroTitle: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 38,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  heroItalic: {
    color: colors.accent,
  },
  heroDesc: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    fontWeight: '300',
    maxWidth: 360,
  },
  heroButtons: {
    gap: 12,
    width: '100%',
    alignItems: 'center',
  },
  // Service Row
  serviceRow: {
    paddingHorizontal: spacing.lg,
    marginTop: -24,
    marginBottom: spacing.lg,
    gap: 2,
  },
  // Welcome
  welcomeSection: {
    backgroundColor: colors.warmWhite,
    paddingVertical: 56,
    paddingHorizontal: spacing.lg,
  },
  welcomeCard: {
    gap: 32,
  },
  welcomeLeft: {},
  welcomeRight: {},
  welcomeLabel: {
    ...typography.headingSm,
    marginBottom: 8,
  },
  welcomeTitle: {
    ...typography.headingLg,
    marginBottom: 14,
  },
  welcomeBody: {
    ...typography.body,
    marginBottom: 10,
    fontSize: 14,
  },
  checklist: {
    marginTop: 18,
  },
  welcomeImage: {
    height: 220,
    borderRadius: borderRadius.xl,
    width: '100%',
  },
  welcomeFloat: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: 18,
    marginTop: -20,
    alignSelf: 'flex-end',
    marginRight: 16,
  },
  welcomeFloatNum: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 24,
    color: colors.cream,
  },
  welcomeFloatLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  // About
  aboutSection: {
    backgroundColor: colors.cream,
    paddingVertical: 56,
    paddingHorizontal: spacing.lg,
  },
  aboutCard: {
    gap: 32,
  },
  aboutLeft: {},
  aboutRight: {},
  aboutLabel: {
    ...typography.headingSm,
    marginBottom: 8,
  },
  aboutTitle: {
    ...typography.headingLg,
    marginBottom: 14,
  },
  aboutBody: {
    ...typography.body,
    marginBottom: 10,
    fontSize: 14,
  },
  aboutLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  aboutLinkText: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
    fontSize: 14,
  },
  aboutImage: {
    height: 220,
    borderRadius: borderRadius.xl,
    width: '100%',
  },
  aboutStats: {
    flexDirection: 'row',
    marginTop: -16,
    backgroundColor: 'rgba(253,248,240,0.95)',
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginLeft: 16,
    marginRight: 16,
  },
  aboutStat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  aboutStatNum: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 20,
    color: colors.primary,
  },
  aboutStatLabel: {
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: colors.textMuted,
    fontWeight: '500',
  },
  // Ministries
  ministriesSection: {
    backgroundColor: colors.warmWhite,
    paddingVertical: 56,
    paddingHorizontal: spacing.lg,
  },
  ministryCards: {
    gap: 16,
  },
  ministryCard: {
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: 28,
    alignItems: 'center',
  },
  ministryIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  ministryCardTitle: {
    ...typography.headingMd,
    fontSize: 18,
    marginBottom: 6,
    textAlign: 'center',
  },
  ministryCardDesc: {
    ...typography.body,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 14,
  },
  ministryCardLink: {
    color: colors.accent,
    fontWeight: '600',
    fontSize: 13,
  },
  // CTA Banner
  ctaBanner: {
    backgroundColor: colors.primary,
    paddingVertical: 56,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  ctaTitle: {
    ...typography.headingLg,
    color: colors.cream,
    textAlign: 'center',
    marginBottom: 10,
  },
  ctaDesc: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 28,
    maxWidth: 340,
    lineHeight: 22,
  },
  // Footer
  footer: {
    backgroundColor: colors.primary,
    paddingTop: 48,
    paddingBottom: 24,
    paddingHorizontal: spacing.lg,
  },
  footerTop: {
    paddingBottom: 32,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    marginBottom: 24,
  },
  footerName: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 18,
    color: colors.cream,
    marginBottom: 10,
  },
  footerTagline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 20,
    marginBottom: 16,
  },
  footerSocials: {
    flexDirection: 'row',
    gap: 10,
  },
  socialBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerBottom: {
    alignItems: 'center',
  },
  footerCopy: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.3)',
  },
});
