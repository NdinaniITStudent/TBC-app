import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Linking,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../constants/theme';
import ScreenHeader from '../components/ScreenHeader';
import InfoCard from '../components/InfoCard';
import SectionTitle from '../components/SectionTitle';

const directions = [
  {
    icon: 'navigate',
    title: 'From Central / Main Road',
    desc: "Head south on Cape Road. We're on the left just past the Dickens Street intersection (look for the Wayside Pulpit on the corner).",
  },
  {
    icon: 'car',
    title: 'Parking',
    desc: 'Limited on-site parking behind the church (enter from Dickens St). Street parking available on Cape Road and side streets. Please be considerate of neighbours.',
  },
  {
    icon: 'accessibility',
    title: 'Accessibility',
    desc: 'Ramp access at the main entrance. Hearing loop available — ask a welcomer for a receiver. Large-print bulletins on request.',
  },
];

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (!name || !email || !subject || !message) {
      Alert.alert('Missing fields', 'Please fill in all fields before sending.');
      return;
    }
    const mailtoUrl = `mailto:admin@trinitybaptist.co.za?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    Linking.openURL(mailtoUrl).catch(() => {
      Alert.alert('Error', 'Could not open email client. Please try again.');
    });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Get in Touch"
          subtitle="We'd love to hear from you — whether you're visiting, have questions, or need prayer."
        />

        {/* Contact Info */}
        <View style={styles.infoSection}>
          <InfoCard
            icon="location"
            iconBg="#FEF5E7"
            iconColor={colors.accent}
            label="Address"
            value="41 Cape Road, Central, Gqeberha (Port Elizabeth), 6001, South Africa"
          />
          <InfoCard
            icon="call"
            iconBg="#FEF5E7"
            iconColor={colors.accent}
            label="Phone"
            value="041 374 3711"
          />
          <InfoCard
            icon="mail"
            iconBg="#FEF5E7"
            iconColor={colors.accent}
            label="Email"
            value="admin@trinitybaptist.co.za"
          />
          <InfoCard
            icon="time"
            iconBg="#FEF5E7"
            iconColor={colors.accent}
            label="Office Hours"
            value="Monday–Friday, 09:00–13:00"
          />

          {/* Socials */}
          <View style={styles.socialRow}>
            <TouchableOpacity
              style={styles.socialBtn}
              onPress={() => Linking.openURL('https://www.facebook.com/trinitybaptistpe/')}
            >
              <Ionicons name="logo-facebook" size={18} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialBtn}
              onPress={() => Linking.openURL('https://www.instagram.com/trinitybaptist_pe/')}
            >
              <Ionicons name="logo-instagram" size={18} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialBtn}
              onPress={() => Linking.openURL('https://www.youtube.com/channel/UCohNelSMuutjLBL9RXueH2Q/featured')}
            >
              <Ionicons name="logo-youtube" size={18} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Directions */}
        <View style={styles.directionsSection}>
          <SectionTitle
            label="GETTING HERE"
            title="Directions & Parking"
            subtitle="Everything you need to find us and settle in."
          />
          {directions.map((dir, i) => (
            <View key={i} style={styles.directionCard}>
              <View style={styles.directionIconWrap}>
                <Ionicons name={dir.icon} size={18} color={colors.primary} />
              </View>
              <Text style={styles.directionTitle}>{dir.title}</Text>
              <Text style={styles.directionDesc}>{dir.desc}</Text>
            </View>
          ))}
        </View>

        {/* Giving */}
        <View style={styles.givingSection}>
          <Text style={styles.givingLabel}>GENEROSITY</Text>
          <Text style={styles.givingTitle}>Giving</Text>
          <View style={styles.givingCard}>
            <Text style={styles.givingQuote}>
              "Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver." — 2 Corinthians 9:7
            </Text>
            <Text style={styles.givingDesc}>
              Your generosity funds gospel ministry locally and globally — from Sunday operations to missionary support, benevolence, and facility upkeep.
            </Text>
            <View style={styles.methods}>
              <View style={styles.method}>
                <Ionicons name="cash" size={16} color={colors.accent} />
                <Text style={styles.methodText}>Cash / Envelope (in service)</Text>
              </View>
              <View style={styles.method}>
                <Ionicons name="business" size={16} color={colors.accent} />
                <Text style={styles.methodText}>
                  EFT: Trinity Baptist Church / Standard Bank / Branch 050410 / Acc 081234567
                </Text>
              </View>
              <View style={styles.method}>
                <Ionicons name="phone-portrait" size={16} color={colors.accent} />
                <Text style={styles.methodText}>SnapScan / Zapper (at welcome desk)</Text>
              </View>
            </View>
            <Text style={styles.givingNote}>
              For giving statements or questions: admin@trinitybaptist.co.za
            </Text>
          </View>
        </View>

        {/* Contact Form */}
        <View style={styles.formSection}>
          <SectionTitle
            label="WE WANT TO HEAR FROM YOU"
            title="Send a Message"
            subtitle="Fill in the form and we'll get back to you as soon as we can."
          />
          <View style={styles.form}>
            <View style={styles.formRow}>
              <TextInput
                style={styles.input}
                placeholder="Your Name"
                placeholderTextColor={colors.textLight}
                value={name}
                onChangeText={setName}
              />
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor={colors.textLight}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />
            </View>
            <TextInput
              style={styles.input}
              placeholder="Subject"
              placeholderTextColor={colors.textLight}
              value={subject}
              onChangeText={setSubject}
            />
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="How can we help you?"
              placeholderTextColor={colors.textLight}
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
            <TouchableOpacity style={styles.sendBtn} onPress={handleSend} activeOpacity={0.8}>
              <Text style={styles.sendBtnText}>Send Message</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.formNote}>
            Prefer a call? <Text style={styles.formNoteLink} onPress={() => Linking.openURL('tel:0413743711')}>041 374 3711</Text> (office hours)
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerCopy}>© 2026 Trinity Baptist Church. All rights reserved.</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.warmWhite,
  },
  // Info
  infoSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 36,
    gap: 6,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  socialBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.warmWhite,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Directions
  directionsSection: {
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.lg,
    paddingVertical: 48,
    gap: 14,
  },
  directionCard: {
    backgroundColor: colors.warmWhite,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: 22,
  },
  directionIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EDF5FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  directionTitle: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 17,
    color: colors.primary,
    marginBottom: 8,
  },
  directionDesc: {
    ...typography.body,
    fontSize: 13,
    lineHeight: 19,
  },
  // Giving
  givingSection: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: 56,
    alignItems: 'center',
  },
  givingLabel: {
    ...typography.headingSm,
    color: colors.accent,
    marginBottom: 8,
  },
  givingTitle: {
    ...typography.headingLg,
    color: colors.cream,
    marginBottom: 20,
  },
  givingCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: borderRadius.lg,
    padding: 28,
    width: '100%',
  },
  givingQuote: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 17,
    color: colors.accent,
    fontStyle: 'italic',
    marginBottom: 18,
    lineHeight: 24,
  },
  givingDesc: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 18,
  },
  methods: {
    gap: 12,
    marginBottom: 18,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  methodText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13.5,
    lineHeight: 20,
    flex: 1,
  },
  givingNote: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.45)',
  },
  // Form
  formSection: {
    backgroundColor: colors.warmWhite,
    paddingHorizontal: spacing.lg,
    paddingVertical: 48,
  },
  form: {
    backgroundColor: colors.warmWhite,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.xl,
    padding: 28,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    gap: 14,
  },
  formRow: {
    flexDirection: 'row',
    gap: 14,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    fontFamily: 'Outfit_400Regular',
    color: colors.text,
    backgroundColor: colors.white,
  },
  textarea: {
    minHeight: 120,
    paddingTop: 13,
  },
  sendBtn: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 28,
  },
  sendBtnText: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 14,
    color: colors.cream,
  },
  formNote: {
    textAlign: 'center',
    marginTop: 16,
    ...typography.body,
    fontSize: 13,
  },
  formNoteLink: {
    color: colors.accent,
    fontWeight: '600',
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
