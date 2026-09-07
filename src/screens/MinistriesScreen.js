import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../constants/theme';
import ScreenHeader from '../components/ScreenHeader';
import MinistryCard from '../components/MinistryCard';

const familyMinistries = [
  {
    title: 'Trinity Kidz',
    schedule: 'Sunday @ 9:30 AM',
    description: "Children's Church ministry during the Sunday service in Trinity Hall for ages 2–13. Includes Bible stories, practical life lessons, memory verses, crafts, activities, singing and dancing.",
    contact: 'Contact Marisa @ 084 205 5892',
  },
  {
    title: 'Lite4Life',
    schedule: 'Friday @ 6:00 PM',
    description: "Youth programme tailor-made for all high school students. We teach practical Bible lessons, have discussions, worship and fellowship together.",
  },
  {
    title: 'Trinity Young Adults',
    schedule: 'Friday @ 6:00 PM',
    description: 'Open to all aged 18–35. A place for like-minded young adults to connect over fellowship, worship, prayer and the Word.',
    contact: 'Contact Sibo @ 078 206 6248',
  },
  {
    title: 'Trinity Ladies',
    schedule: 'By Events Only',
    description: "Ladies meet every second month for worshipping, fellowshipping and being encouraged through God's Word. A great escape from the busy life of work and family.",
    contact: 'Contact Jacqui @ 084 510 4810',
  },
  {
    title: "Forge (Men's Ministry)",
    schedule: 'By Events Only',
    description: "Men get together for fellowship, encouragement and open discussion around God's word. Activities vary from breakfast to hikes to watching sports or praying together.",
  },
  {
    title: 'Retired Persons Fellowship',
    schedule: 'By Events Only',
    description: 'Retired persons get together during the year for a relaxing time of fellowship, worship and encouragement over tea and biscuits.',
  },
];

const churchMinistries = [
  {
    title: 'Prayer Meeting',
    schedule: 'Tuesday @ 6:00 PM on Zoom',
    description: 'Prayer is vital in the life of Trinity. We would love for you to join us as we seek God together.',
  },
  {
    title: 'Bible Study',
    schedule: 'Wednesday Mornings',
    description: "Studying God's Word has always been a priority at Trinity. These studies run throughout the year covering a variety of Bible books and theological concepts. Currently studying Isaiah.",
    contact: 'Contact Church Office @ 041 374 3711',
  },
  {
    title: 'Connect Groups',
    schedule: 'Various Times & Locations',
    description: 'We believe Connect Groups are the best place to connect with others, find encouragement and grow in your faith. We encourage all members to join a Connect Group.',
    contact: 'Contact Church Office @ 041 374 3711',
  },
];

const sundayMinistries = [
  {
    title: 'Worship Team',
    schedule: 'Thursday @ 5:30 PM',
    description: "Our worship team meets every Thursday to prepare for Sunday worship. If you have a heart for worship, can play an instrument or sing, we'd love you to join.",
    contact: 'Contact Lucretia @ 076 373 1747',
  },
  {
    title: 'Media & Tech Team',
    schedule: 'Sunday Services',
    description: 'Our media & tech team are a vital part of church life. We need dedicated, tech-savvy people for the sound desk, data projector, camera, lights and live stream.',
    contact: 'Contact Afikile @ 083 928 5676',
  },
  {
    title: 'Fellowship Ministry',
    schedule: 'After Sunday Service',
    description: 'At Trinity we value fellowship. Our fellowship ministry facilitates this by preparing refreshments after the Sunday service.',
    contact: 'Contact Jackie @ 084 510 4810',
  },
  {
    title: 'Communion Ministry',
    schedule: 'Monthly',
    description: "Meeting around the Lord's table is important at Trinity. We have a dedicated team who set up our communion service once a month.",
    contact: 'Contact Pat @ 082 963 7069',
  },
];

const missionsMinistries = [
  {
    title: 'Missions Committee',
    schedule: 'Ongoing',
    description: 'Missions is one of the pillars at Trinity. We are involved in local and global missions, facilitating opportunities, liaising with missionaries and raising awareness.',
    contact: 'Contact James @ 072 106 0547',
  },
  {
    title: 'Wayside Pulpit',
    schedule: 'Cape Road & Dickens Street',
    description: 'We display scriptures on our wayside pulpit at the corner of Cape Road and Dickens Street to encourage people as they walk by day by day.',
  },
];

function MinistrySection({ icon, iconBg, iconColor, title, items }) {
  return (
    <View style={styles.ministrySection}>
      <View style={styles.ministryHeader}>
        <View style={[styles.ministryHeaderIcon, { backgroundColor: iconBg }]}>
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
        <Text style={styles.ministryHeaderTitle}>{title}</Text>
      </View>
      {items.map((item, i) => (
        <MinistryCard key={i} {...item} />
      ))}
    </View>
  );
}

export default function MinistriesScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="Our Ministries"
        subtitle="We offer a range of ministries for the whole family."
      />

      <MinistrySection
        icon="heart-handshake"
        iconBg="#FEF5E7"
        iconColor={colors.accent}
        title="Family Ministries"
        items={familyMinistries}
      />

      <MinistrySection
        icon="book"
        iconBg="#EDF5FC"
        iconColor={colors.primaryMid}
        title="Church Ministries"
        items={churchMinistries}
      />

      <MinistrySection
        icon="musical-notes"
        iconBg="#EDF7EE"
        iconColor={colors.sage}
        title="Sunday Ministries"
        items={sundayMinistries}
      />

      <MinistrySection
        icon="globe"
        iconBg="#F3EFE7"
        iconColor={colors.primary}
        title="Missions & Outreach"
        items={missionsMinistries}
      />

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
  ministrySection: {
    paddingVertical: 36,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.warmWhite,
  },
  ministryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: colors.border,
    gap: 12,
  },
  ministryHeaderIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ministryHeaderTitle: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 20,
    color: colors.primary,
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
