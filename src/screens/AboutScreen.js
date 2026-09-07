import React from 'react';
import { ScrollView, View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../constants/theme';
import ScreenHeader from '../components/ScreenHeader';
import SectionTitle from '../components/SectionTitle';

const { width } = Dimensions.get('window');

const coreValues = [
  { icon: 'heart', label: 'Love God', desc: 'Worship Him intimately and passionately' },
  { icon: 'megaphone', label: 'Reach the Lost', desc: 'Lead people in our neighbourhoods and world to Jesus' },
  { icon: 'people', label: 'Love Others', desc: 'Care for our spiritual family with genuine love' },
  { icon: 'trending-up', label: 'Grow Together', desc: 'Grow as disciples, discover calling, develop leadership' },
  { icon: 'hand-left', label: 'Serve', desc: 'Serve in our church, community and Christian networks' },
];

const missionPoints = [
  'Love God and worship Him intimately.',
  'Lead the lost in our neighbourhoods, cities and the world to Jesus.',
  'Love and care for our spiritual family.',
  'Grow as disciples, discover our calling, and develop our leadership.',
  'Serve in our church, community and Christian networks.',
];

const timeline = [
  { date: '11 March 1958', text: 'Idea of amalgamation first broached by Rev. L J Gardner' },
  { date: '28 May 1958', text: 'Decision to amalgamate taken by both churches' },
  { date: '11 February 1959', text: 'Amalgamation accomplished — Trinity Baptist Church is born' },
  { date: '30 November 1960', text: 'Decision to build as a result of generous gift from Mr S R Siberry' },
  { date: '18 November 1961', text: 'Opening of the new church building by Mr S R Siberry' },
];

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="About Us"
        subtitle="Our vision, mission, history, and the story behind Trinity Baptist Church."
      />

      {/* Vision */}
      <View style={styles.visionSection}>
        <View style={styles.visionCard}>
          <Text style={styles.sectionLabel}>OUR VISION</Text>
          <Text style={styles.sectionTitle}>
            Knowing Jesus{'\n'}and making Him known
          </Text>
          <Text style={styles.bodyText}>
            At Trinity we have a great passion and desire to know Jesus in the truest and fullest sense. We are convinced and convicted that knowing Him should move one into making Him known to others as well.
          </Text>
          <Text style={styles.bodyText}>
            This vision drives everything we do — from our Sunday services to our community outreach, from our children's ministry to our small group discipleship.
          </Text>
          <Image
            source={require('../assets/images/people.jpg')}
            style={styles.visionImage}
            resizeMode="cover"
          />
        </View>
      </View>

      {/* Core Values */}
      <View style={styles.valuesSection}>
        <SectionTitle
          label="WHAT GUIDES US"
          title="Core Values"
          subtitle="The principles that shape our church community and ministry."
        />
        <View style={styles.valuesGrid}>
          {coreValues.map((val, i) => (
            <View key={i} style={styles.valueCard}>
              <View style={styles.valueIconWrap}>
                <Ionicons name={val.icon} size={20} color={colors.accent} />
              </View>
              <Text style={styles.valueTitle}>{val.label}</Text>
              <Text style={styles.valueDesc}>{val.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Mission */}
      <View style={styles.missionSection}>
        <SectionTitle
          label="OUR MISSION"
          title="Mission Statement"
          subtitle="Five commitments that define who we are and what we do."
        />
        {missionPoints.map((point, i) => (
          <View key={i} style={styles.missionItem}>
            <View style={styles.missionNum}>
              <Text style={styles.missionNumText}>{i + 1}</Text>
            </View>
            <Text style={styles.missionText}>{point}</Text>
          </View>
        ))}
      </View>

      {/* History */}
      <View style={styles.historySection}>
        <Text style={styles.historyLabel}>SINCE 1959</Text>
        <Text style={styles.historyTitle}>Our History</Text>
        <Text style={styles.historyBody}>
          The present church came into being on 11 February 1959 as an amalgamation of Queen Street Baptist and Cape Road Baptist churches. The Cape Road church had been established in the 1930s.
        </Text>
        <Text style={styles.historyBody}>
          The current larger building was constructed with the merging of the two churches in mind and its pitched roof was designed to mimic two praying hands. The name Trinity has its roots in the thought that two churches were able to merge in order to form a third church.
        </Text>
        <Text style={styles.historyBody}>
          In 2019 we hosted our 60th anniversary celebration with 150 members.
        </Text>

        <View style={styles.timeline}>
          {timeline.map((item, i) => (
            <View key={i} style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              {i < timeline.length - 1 && <View style={styles.timelineLine} />}
              <View style={styles.timelineContent}>
                <Text style={styles.timelineDate}>{item.date}</Text>
                <Text style={styles.timelineText}>{item.text}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* The Tweed */}
      <View style={styles.tweedSection}>
        <Text style={styles.sectionLabel}>A UNIQUE CONNECTION</Text>
        <Text style={styles.sectionTitle}>The Tweed</Text>
        <Text style={styles.bodyText}>
          Trinity Baptist has a fascinating connection with a paddle/steam ship called the Tweed, first launched in the Bombay Dockyard, India, in 1854.
        </Text>
        <Text style={styles.bodyText}>
          In 1888 the ship ran into disrepair in Algoa Bay and was towed into Port Elizabeth Harbour for the final time. It was dismantled and its usable parts auctioned off. The beams of the ship were used to build the roof of a church in Port Elizabeth — believed to be Trinity Baptist.
        </Text>
        <Text style={styles.bodyText}>
          What is confirmed is that Trinity had a few furniture items constructed from the wood of the ship, namely a communion table and chairs.
        </Text>
      </View>

      {/* Footer */}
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
  sectionLabel: {
    ...typography.headingSm,
    marginBottom: 8,
  },
  sectionTitle: {
    ...typography.headingLg,
    marginBottom: 14,
  },
  bodyText: {
    ...typography.body,
    marginBottom: 12,
    fontSize: 14,
  },
  // Vision
  visionSection: {
    backgroundColor: colors.warmWhite,
    paddingVertical: 48,
    paddingHorizontal: spacing.lg,
  },
  visionCard: {},
  visionImage: {
    height: 200,
    borderRadius: borderRadius.xl,
    width: '100%',
    marginTop: 20,
  },
  // Values
  valuesSection: {
    backgroundColor: colors.cream,
    paddingVertical: 48,
    paddingHorizontal: spacing.lg,
  },
  valuesGrid: {
    gap: 12,
  },
  valueCard: {
    backgroundColor: colors.warmWhite,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: 22,
    alignItems: 'center',
  },
  valueIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#FEF5E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  valueTitle: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 16,
    color: colors.primary,
    marginBottom: 4,
    textAlign: 'center',
  },
  valueDesc: {
    ...typography.body,
    fontSize: 12.5,
    textAlign: 'center',
    lineHeight: 18,
  },
  // Mission
  missionSection: {
    backgroundColor: colors.cream,
    paddingVertical: 48,
    paddingHorizontal: spacing.lg,
  },
  missionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 16,
  },
  missionNum: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  missionNumText: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 16,
    color: colors.cream,
  },
  missionText: {
    ...typography.body,
    fontSize: 14.5,
    flex: 1,
    color: colors.text,
  },
  // History
  historySection: {
    backgroundColor: colors.primary,
    paddingVertical: 56,
    paddingHorizontal: spacing.lg,
  },
  historyLabel: {
    ...typography.headingSm,
    color: colors.accent,
    marginBottom: 8,
  },
  historyTitle: {
    ...typography.headingLg,
    color: colors.cream,
    marginBottom: 16,
  },
  historyBody: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14.5,
    lineHeight: 22,
    marginBottom: 12,
  },
  timeline: {
    marginTop: 40,
  },
  timelineItem: {
    flexDirection: 'row',
    paddingLeft: 24,
    position: 'relative',
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
    position: 'absolute',
    left: 0,
    top: 4,
    zIndex: 2,
  },
  timelineLine: {
    position: 'absolute',
    left: 5,
    top: 16,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    zIndex: 1,
  },
  timelineContent: {
    paddingBottom: 28,
    flex: 1,
  },
  timelineDate: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 3,
  },
  timelineText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13.5,
    lineHeight: 20,
  },
  // Tweed
  tweedSection: {
    backgroundColor: colors.warmWhite,
    paddingVertical: 48,
    paddingHorizontal: spacing.lg,
  },
  // Footer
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
