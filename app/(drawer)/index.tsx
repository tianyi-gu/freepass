import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { FreepassHeader } from '@/components/freepass-header';
import { FreepassTabBar } from '@/components/freepass-tab-bar';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { FreepassColors } from '@/constants/theme';
import { useUser } from '@/contexts/user-context';
import { useDocuments } from '@/hooks/use-documents';

function QuickActionBtn({
  icon,
  label,
  onPress,
  accent,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  accent?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label}
      style={[styles.quickBtn, accent && styles.quickBtnAccent]}
      onPress={onPress}
      android_ripple={{ color: FreepassColors.lightGray }}>
      <View style={[styles.quickBtnIcon, accent && styles.quickBtnIconAccent]}>
        <IconSymbol name={icon as any} size={22} color={accent ? FreepassColors.white : FreepassColors.primary} />
      </View>
      <Text style={[styles.quickBtnLabel, accent && styles.quickBtnLabelAccent]}>{label}</Text>
    </Pressable>
  );
}

function FeatureCard({
  label,
  title,
  body,
  btnText,
  btnIcon,
  onPress,
  dark,
}: {
  label: string;
  title: string;
  body: string;
  btnText: string;
  btnIcon: string;
  onPress: () => void;
  dark?: boolean;
}) {
  return (
    <View style={[styles.featureCard, dark && styles.featureCardDark]}>
      <Text style={[styles.featureLabel, dark && styles.featureLabelDark]}>{label}</Text>
      <Text style={[styles.featureTitle, dark && styles.featureTitleDark]}>{title}</Text>
      <Text style={[styles.featureBody, dark && styles.featureBodyDark]}>{body}</Text>
      <Pressable
        style={[styles.featureBtn, dark && styles.featureBtnDark]}
        onPress={onPress}
        android_ripple={{ color: dark ? FreepassColors.accent : FreepassColors.primaryDark }}>
        <IconSymbol name={btnIcon as any} size={18} color={FreepassColors.white} />
        <Text style={styles.featureBtnText}>{btnText}</Text>
      </Pressable>
    </View>
  );
}

export default function HomeScreen() {
  const { user } = useUser();
  const { width } = useWindowDimensions();
  const documentsUserId = user && !user.isGuest ? user.id : null;
  const { documents, isLoading: documentsLoading, loadError } = useDocuments(documentsUserId);
  const showDocumentsPrompt = !!documentsUserId && !documentsLoading && !loadError && documents.length === 0;

  return (
    <View style={styles.container}>
      <FreepassHeader title="Philadelphia" showMenu />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View>
          <Image
            source={require('@/assets/images/hero-crowd.png')}
            style={{ width: '100%', height: Math.min(240, Math.round(width * 0.38)) }}
            resizeMode="cover"
          />
          <View style={styles.heroContent}>
            <Text accessibilityRole="header" style={styles.heroFreePass}>FreePass</Text>
            <Text style={styles.heroSubline}>
              {user && !user.isGuest ? `Welcome back, ${user.displayName || 'there'}!` : 'Find housing, work and support as you return home to Philadelphia.'}
            </Text>
            {!user && (
              <View style={styles.actions}>
                <Pressable
                  accessibilityRole="button" accessibilityLabel="Create free account"
                  style={styles.heroSignUpButton}
                  onPress={() => router.push('/signup' as never)}>
                  <Text style={styles.heroSignUpText}>Create free account</Text>
                </Pressable>
                <Pressable accessibilityRole="button" style={styles.loginButton}
                  onPress={() => router.push('/signup?mode=login' as never)}>
                  <Text style={styles.loginText}>Log in</Text>
                </Pressable>
              </View>
            )}
            <Text style={styles.heroSupporter}>Supported by The Fountain Fund</Text>
          </View>
        </View>

        {/* Body */}
        <View style={styles.body}>

          {/* Document prompt */}
          {showDocumentsPrompt && (
            <View style={styles.docPromptCard}>
              <View style={styles.docPromptIconWrap}>
                <IconSymbol name="doc.text.fill" size={20} color={FreepassColors.white} />
              </View>
              <View style={styles.docPromptText}>
                <Text style={styles.docPromptTitle}>Keep your documents safe</Text>
                <Text style={styles.docPromptBody}>
                  Snap a photo of your ID, certifications, or paperwork — private to your account.
                </Text>
              </View>
              <Pressable
                style={styles.docPromptBtn}
                onPress={() => router.push('/documents' as never)}>
                <IconSymbol name="plus" size={14} color={FreepassColors.accent} />
                <Text style={styles.docPromptBtnText}>Add</Text>
              </Pressable>
            </View>
          )}

          {/* Quick access grid */}
          <Text style={styles.sectionLabel}>Quick access</Text>
          <View style={styles.quickGrid}>
            <QuickActionBtn icon="magnifyingglass" label="Resources" onPress={() => router.push('/quick-list' as never)} />
            <QuickActionBtn icon="location.fill" label="Near Me" onPress={() => router.push('/map-view' as never)} accent />
            <QuickActionBtn icon="sparkles" label="Ask Casey" onPress={() => router.replace('/(drawer)/casey' as never)} />
            <QuickActionBtn icon="calendar" label="Events" onPress={() => router.replace('/(drawer)/event-calendar' as never)} />
          </View>

          {/* Feature cards */}
          <Text style={styles.sectionLabel}>Explore</Text>

          <FeatureCard
            label="RESOURCES"
            title="Find local services"
            body="Housing, employment, legal aid, mental health, and more — all in one place to help you navigate reentry with confidence."
            btnText="Browse resources"
            btnIcon="magnifyingglass"
            onPress={() => router.push('/quick-list' as never)}
          />

          <FeatureCard
            label="FINANCIAL LITERACY"
            title="Learning Academy"
            body="Practice budgeting, learn how credit works, and explore free courses at your own pace."
            btnText="ACCESS LEARNING ACADEMY"
            btnIcon="play.rectangle.fill"
            onPress={() => router.replace('/(drawer)/learning-academy' as never)}
            dark
          />

          <FeatureCard
            label="COMMUNITY"
            title="Message Board"
            body="Connect with others on the same path. Share resources, wins, and support each other through the reentry journey."
            btnText="VISIT COMMUNITY BOARD"
            btnIcon="bubble.left.and.bubble.right.fill"
            onPress={() => router.replace('/(drawer)/message-board' as never)}
          />

          <FeatureCard
            label="MEDIA"
            title="Interview Library"
            body="Watch videos of local organizations and hear from people who've been through reentry — so you know what to expect."
            btnText="VIEW COURSES & VIDEOS"
            btnIcon="play.rectangle.fill"
            onPress={() => router.push('/interview-library' as never)}
            dark
          />

          {!user && (
            <View style={styles.joinCard}>
              <Text style={styles.joinTitle}>Join FreePass for Free</Text>
              <Text style={styles.joinBody}>
                Create an account to save resources, get personalized recommendations, and connect with your community.
              </Text>
              <Pressable
                style={styles.joinBtn}
                onPress={() => router.push('/signup' as never)}>
                <IconSymbol name="plus" size={16} color={FreepassColors.white} />
                <Text style={styles.joinBtnText}>SIGN UP FREE</Text>
              </Pressable>
            </View>
          )}

        </View>
      </ScrollView>
      <FreepassTabBar activeTab="home" />
    </View>
  );
}

const CARD_SHADOW = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.07,
  shadowRadius: 8,
  elevation: 3,
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: FreepassColors.offWhite },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },

  // Hero
  heroContent: { backgroundColor: FreepassColors.primary, paddingHorizontal: 22, paddingVertical: 18 },
  heroSupporter: { color: '#BBDBEF', fontSize: 13, marginTop: 14 },
  heroFreePass: { color: FreepassColors.white, fontSize: 38, fontWeight: '800', letterSpacing: -1 },
  heroSubline: { color: FreepassColors.white, fontSize: 17, lineHeight: 23, marginTop: 4, maxWidth: 520 },
  actions: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 16 },
  heroSignUpButton: {
    backgroundColor: FreepassColors.mint, paddingVertical: 13, paddingHorizontal: 20,
    borderRadius: 12, minHeight: 46,
  },
  heroSignUpText: { fontSize: 16, fontWeight: '700', color: FreepassColors.primaryDark },
  loginButton: { paddingVertical: 13, paddingHorizontal: 14, minHeight: 46 },
  loginText: { color: FreepassColors.white, fontSize: 16, fontWeight: '700' },
  body: { padding: 18, gap: 8 },
  sectionLabel: {
    fontSize: 21, fontWeight: '700', color: FreepassColors.primaryDark,
    marginTop: 4, marginBottom: 6,
  },

  // Document prompt
  docPromptCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: FreepassColors.primary,
    borderRadius: 14,
    padding: 14,
    ...CARD_SHADOW,
  },
  docPromptIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docPromptText: { flex: 1 },
  docPromptTitle: { fontSize: 14, fontWeight: '700', color: FreepassColors.white },
  docPromptBody: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2, lineHeight: 17 },
  docPromptBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: FreepassColors.white,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  docPromptBtnText: { fontSize: 13, fontWeight: '700', color: FreepassColors.accent },

  // Quick access grid
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 8,
  },
  quickBtn: {
    width: '47.5%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: FreepassColors.white,
    borderRadius: 14,
    padding: 12,
    ...CARD_SHADOW,
  },
  quickBtnAccent: {
    backgroundColor: FreepassColors.primary,
  },
  quickBtnIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: FreepassColors.offWhite,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickBtnIconAccent: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  quickBtnLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: FreepassColors.text,
    flex: 1,
  },
  quickBtnLabelAccent: {
    color: FreepassColors.white,
  },

  // Feature cards
  featureCard: {
    backgroundColor: FreepassColors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 4,
    ...CARD_SHADOW,
  },
  featureCardDark: {
    backgroundColor: FreepassColors.primary,
  },
  featureLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: FreepassColors.accent,
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  featureLabelDark: {
    color: FreepassColors.accentLight,
  },
  featureTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: FreepassColors.text,
    marginBottom: 8,
    lineHeight: 28,
  },
  featureTitleDark: {
    color: FreepassColors.white,
  },
  featureBody: {
    fontSize: 14,
    lineHeight: 21,
    color: FreepassColors.textSecondary,
    marginBottom: 16,
  },
  featureBodyDark: {
    color: 'rgba(255,255,255,0.75)',
  },
  featureBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: FreepassColors.accent,
    paddingVertical: 13,
    borderRadius: 10,
  },
  featureBtnDark: {
    backgroundColor: FreepassColors.accentLight,
  },
  featureBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: FreepassColors.white,
  },

  // Join card
  joinCard: {
    backgroundColor: FreepassColors.accent,
    borderRadius: 16,
    padding: 20,
    marginTop: 4,
    ...CARD_SHADOW,
  },
  joinTitle: { fontSize: 20, fontWeight: '800', color: FreepassColors.white, marginBottom: 8 },
  joinBody: { fontSize: 14, lineHeight: 21, color: 'rgba(255,255,255,0.85)', marginBottom: 16 },
  joinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: FreepassColors.white,
    paddingVertical: 13,
    borderRadius: 10,
  },
  joinBtnText: { fontSize: 14, fontWeight: '700', color: FreepassColors.accent },
});
