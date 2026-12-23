import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { FreepassHeader } from '@/components/freepass-header';
import { FreepassColors } from '@/constants/theme';
import { openWebUrl } from '@/lib/links';

const BANZAI_URL = 'https://fountainfund.banzai.org/wellness';
const FDIC_CATALOG_URL = 'https://playmoneysmart.fdic.gov/';

const MONEY_SMART_COURSES = [
  { title: 'Your Income and Expenses', desc: 'Track and understand your money coming in and money going out.' },
  { title: 'Making Housing Decisions', desc: 'Estimate monthly housing costs and learn what to expect when renting.' },
  { title: 'Your Money Values and Influences', desc: 'Understand what matters to you and how it affects your finance management.' },
  { title: 'Your Spending and Saving Plan', desc: 'Make a plan for everyday spending and saving.' },
  { title: 'Building Your Financial Future', desc: 'Create a personal plan to build assets for a solid financial future.' },
  { title: 'You Can Bank On It', desc: 'Understand banking services and build a positive relationship with a financial institution.' },
  { title: 'Your Savings', desc: 'Find ways to save money for your goals, large purchases, and unexpected expenses.' },
  { title: 'Borrowing Basics', desc: 'Compare borrowing options and understand the costs of each.' },
  { title: 'Buying a Home', desc: 'Prepare to finance the purchase of a home, and move forward to finalize.' },
  { title: 'Credit Reports and Scores', desc: 'Learn ways to understand, access, and improve your credit reports and scores.' },
  { title: 'Managing Debt', desc: 'Understand the meaning of debt and how to manage it.' },
  { title: 'Using Credit Cards', desc: 'Learn how credit cards work and how to manage your balance.' },
  { title: 'Disasters - Financial Preparation', desc: 'Learn ways to prepare financially for potential disasters and recover.' },
  { title: 'Protecting Your Identity', desc: 'Learn asset risk management and how to protect yourself against fraud.' },
];

export default function MoneySmartScreen() {
  return (
    <View style={styles.container}>
      <FreepassHeader title="Money Smart" showBack showLogo={false} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.subtitle}>Learning Academy</Text>
          <Text style={styles.title}>FDIC Money Smart</Text>
          <Text style={styles.body}>
            Practice everyday money skills with free lessons on the FDIC website.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Getting a certificate</Text>
          <Text style={styles.body}>
            Create an account on the FDIC website if you want to earn a certificate.
          </Text>
          <Pressable
            style={styles.ctaBtn}
            onPress={() => openWebUrl(FDIC_CATALOG_URL)}
            android_ripple={{ color: FreepassColors.primaryDark }}>
            <Text style={styles.ctaText}>OPEN FDIC MONEY SMART</Text>
          </Pressable>
        </View>

        <Text style={styles.courseListTitle}>Course topics</Text>
        <Text style={styles.body}>Each topic opens the FDIC catalog. Choose the matching lesson there.</Text>
        {MONEY_SMART_COURSES.map((c) => (
          <Pressable key={c.title} style={styles.courseRow} accessibilityRole="link"
            accessibilityHint="Opens the FDIC Money Smart catalog"
            onPress={() => openWebUrl(FDIC_CATALOG_URL)}>
            <View style={styles.courseText}>
              <Text style={styles.courseBtnText}>{c.title}</Text>
              <Text style={styles.courseDesc}>{c.desc}</Text>
            </View>
            <Text accessible={false} style={styles.arrow}>↗</Text>
          </Pressable>
        ))}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>More financial education</Text>
          <Text style={styles.body}>
            Access additional financial wellness resources provided by The Fountain Fund through Banzai.
          </Text>
          <Pressable
            style={styles.ctaBtn}
            onPress={() => openWebUrl(BANZAI_URL)}
            android_ripple={{ color: FreepassColors.primaryDark }}>
            <Text style={styles.ctaText}>FINANCIAL EDUCATION (BANZAI)</Text>
          </Pressable>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: FreepassColors.primary },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 48 },
  header: {
    marginBottom: 12,
  },
  title: { fontSize: 28, fontWeight: '800', color: FreepassColors.white, marginBottom: 8 },
  subtitle: { fontSize: 16, fontWeight: '600', color: FreepassColors.mint, marginBottom: 6 },
  body: {
    fontSize: 15,
    color: FreepassColors.white,
    lineHeight: 24,
    marginBottom: 12,
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: FreepassColors.white,
    marginBottom: 12,
  },
  ctaBtn: {
    backgroundColor: FreepassColors.mint,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '700',
    color: FreepassColors.primaryDark,
  },
  courseListTitle: { fontSize: 20, fontWeight: '700', color: FreepassColors.white, marginTop: 14, marginBottom: 6 },
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopColor: '#52718B',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingVertical: 14,
    gap: 14,
  },
  courseText: { flex: 1 },
  courseBtnText: { fontSize: 17, fontWeight: '700', color: FreepassColors.white },
  courseDesc: { fontSize: 15, color: '#D5E4F1', lineHeight: 21, marginTop: 4 },
  arrow: { fontSize: 23, color: FreepassColors.mint },
});
