import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { openPrivacyPolicy } from '@/components/ai-consent-notice';
import { FreepassHeader } from '@/components/freepass-header';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { FreepassColors } from '@/constants/theme';
import { useAiConsent } from '@/contexts/ai-consent-context';
import { useUser } from '@/contexts/user-context';
import { useDocuments } from '@/hooks/use-documents';
import { openEmail } from '@/lib/links';

const SUPPORT_EMAIL = 'mbutler@fountainfund.org';

// Privacy controls shown to guests and signed-in users alike: the Casey AI
// data-sharing consent can be reviewed/revoked here (App Review 5.1.1(i)),
// and the privacy policy is one tap away.
function PrivacySection() {
  const aiConsent = useAiConsent();
  const isOn = aiConsent.status === 'accepted';
  const statusLabel = aiConsent.status === 'loading' ? '' : isOn ? 'On' : 'Off';

  const handleAiSharing = useCallback(() => {
    if (isOn) {
      Alert.alert(
        'Turn off Casey?',
        'Casey will stop working until you turn it back on, and nothing more will be sent to OpenAI. Everything else in FreePass keeps working.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Turn Off', style: 'destructive', onPress: () => { aiConsent.decline(); } },
        ],
      );
      return;
    }
    // Turning it on always goes through the full notice on the Casey screen.
    router.replace('/(drawer)/casey' as never);
  }, [isOn, aiConsent]);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Privacy</Text>
      <Pressable
        style={styles.menuRow}
        onPress={handleAiSharing}
        accessibilityRole="button"
        accessibilityLabel={`Casey AI data sharing, currently ${statusLabel || 'loading'}`}
        android_ripple={{ color: FreepassColors.lightGray }}>
        <IconSymbol name="sparkles" size={22} color={FreepassColors.primary} />
        <Text style={styles.menuLabel}>Casey AI data sharing</Text>
        <Text style={[styles.menuValue, isOn && styles.menuValueOn]}>{statusLabel}</Text>
        <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
      </Pressable>
      <Pressable
        style={styles.menuRow}
        onPress={openPrivacyPolicy}
        accessibilityRole="link"
        accessibilityLabel="Read the privacy policy"
        android_ripple={{ color: FreepassColors.lightGray }}>
        <IconSymbol name="doc.text.fill" size={22} color={FreepassColors.primary} />
        <Text style={styles.menuLabel}>Privacy Policy</Text>
        <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
      </Pressable>
      <Text style={styles.sectionNote}>
        Casey sends your messages and optional audio to OpenAI through FreePass’s Supabase backend.
        Survey sharing needs separate permission. Turn AI sharing off here at any time.
      </Text>
    </View>
  );
}

function SupportSection() {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>FreePass support</Text>
      <Text style={styles.sectionNote}>
        Michael Butler owns FreePass. The Fountain Fund supports the project.
      </Text>
      <Pressable
        style={styles.menuRow}
        accessibilityRole="link"
        accessibilityLabel={`Email FreePass support at ${SUPPORT_EMAIL}`}
        onPress={() => openEmail(SUPPORT_EMAIL)}
        android_ripple={{ color: FreepassColors.lightGray }}>
        <IconSymbol name="envelope.fill" size={22} color={FreepassColors.primary} />
        <Text selectable style={styles.menuLabel}>{SUPPORT_EMAIL}</Text>
        <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
      </Pressable>
    </View>
  );
}

export default function AccountScreen() {
  const { user, logOut, deleteAccount } = useUser();
  const documentsUserId = user && !user.isGuest ? user.id : null;
  const { documents } = useDocuments(documentsUserId);
  const docCount = documents.length;
  const [deleting, setDeleting] = useState(false);

  const handleLogOut = useCallback(async () => {
    try {
      await logOut();
      router.replace('/signup');
    } catch {
      Alert.alert('Could not sign out', 'Check your connection and try again before sharing this device.');
    }
  }, [logOut]);

  const handleDeleteAccount = useCallback(() => {
    Alert.alert(
      'Delete your account?',
      'This permanently deletes your account, your saved documents, your survey answers, and your saved resources. Posts you made on the community board will stay but will no longer show your name. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete My Account',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true);
            try {
              await deleteAccount();
              Alert.alert('Account deleted', 'Your account and data have been deleted.');
              router.replace('/signup');
            } catch (err: any) {
              Alert.alert(
                'Could not delete account',
                err?.message || 'Something went wrong. Please try again, or contact FreePass support for help.',
              );
            } finally {
              setDeleting(false);
            }
          },
        },
      ],
    );
  }, [deleteAccount]);

  // Not logged in or guest — prompt to create account
  if (!user || user.isGuest) {
    return (
      <View style={styles.container}>
        <FreepassHeader showLogo showMenu showBack={false} />
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.avatarSection}>
            <View style={styles.avatar}>
              <IconSymbol name="person.fill" size={48} color={FreepassColors.primary} />
            </View>
            <Text style={styles.userName}>Guest User</Text>
            <Text style={styles.userEmail}>Browsing as guest</Text>
          </View>

          <View style={styles.promptCard}>
            <Text style={styles.promptTitle}>Get More from FreePass</Text>
            <Text style={styles.promptBody}>
              Create a free account to save resources, get personalized recommendations, and connect
              with the community.
            </Text>
            <Pressable
              style={styles.createAccountBtn}
              onPress={() => router.push('/signup')}
              android_ripple={{ color: FreepassColors.primaryDark }}>
              <IconSymbol name="plus" size={18} color={FreepassColors.white} />
              <Text style={styles.createAccountText}>CREATE AN ACCOUNT</Text>
            </Pressable>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resources</Text>
            <Pressable
              style={styles.menuRow}
              onPress={() => router.push('/quick-list' as never)}
              android_ripple={{ color: FreepassColors.lightGray }}>
              <IconSymbol name="map.fill" size={22} color={FreepassColors.primary} />
              <Text style={styles.menuLabel}>Browse Resources</Text>
              <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
            </Pressable>
            <Pressable
              style={styles.menuRow}
              onPress={() => router.push('/documents' as never)}
              android_ripple={{ color: FreepassColors.lightGray }}>
              <IconSymbol name="doc.text.fill" size={22} color={FreepassColors.primary} />
              <Text style={styles.menuLabel}>My Documents</Text>
              <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
            </Pressable>
          </View>

          <PrivacySection />
          <SupportSection />
        </ScrollView>
      </View>
    );
  }

  // Logged-in user
  return (
    <View style={styles.container}>
      <FreepassHeader showLogo showMenu showBack={false} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarInitial}>
              {(user.displayName || user.email || 'U')[0].toUpperCase()}
            </Text>
          </View>
          <Text style={styles.userName}>{user.displayName || 'FreePass User'}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <Pressable
            style={styles.menuRow}
            onPress={() => router.push('/onboarding' as never)}
            android_ripple={{ color: FreepassColors.lightGray }}>
            <IconSymbol name="person.fill" size={22} color={FreepassColors.primary} />
            <Text style={styles.menuLabel}>Edit Profile</Text>
            <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
          </Pressable>
          <Pressable
            style={styles.menuRow}
            onPress={() => router.push('/onboarding' as never)}
            android_ripple={{ color: FreepassColors.lightGray }}>
            <IconSymbol name="doc.text.fill" size={22} color={FreepassColors.primary} />
            <Text style={styles.menuLabel}>Retake Survey</Text>
            <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resources</Text>
          <Pressable
            style={styles.menuRow}
            onPress={() => router.push('/quick-list' as never)}
            android_ripple={{ color: FreepassColors.lightGray }}>
            <IconSymbol name="map.fill" size={22} color={FreepassColors.primary} />
            <Text style={styles.menuLabel}>Saved Resources</Text>
            <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
          </Pressable>
          <Pressable
            style={styles.menuRow}
            onPress={() => router.push('/documents' as never)}
            android_ripple={{ color: FreepassColors.lightGray }}>
            <IconSymbol name="doc.text.fill" size={22} color={FreepassColors.primary} />
            <Text style={styles.menuLabel}>My Documents</Text>
            {docCount > 0 && (
              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>{docCount}</Text>
              </View>
            )}
            <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
          </Pressable>
          <Pressable
            style={styles.menuRow}
            onPress={() => router.replace('/(drawer)/event-calendar' as never)}
            android_ripple={{ color: FreepassColors.lightGray }}>
            <IconSymbol name="calendar" size={22} color={FreepassColors.primary} />
            <Text style={styles.menuLabel}>My Events</Text>
            <IconSymbol name="chevron.right" size={20} color={FreepassColors.textSecondary} />
          </Pressable>
        </View>

        {Object.keys(user.surveyAnswers).length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Profile Summary</Text>
            {user.surveyAnswers.immediate_needs && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Looking for help with</Text>
                <Text style={styles.summaryValue}>
                  {Array.isArray(user.surveyAnswers.immediate_needs)
                    ? (user.surveyAnswers.immediate_needs as string[]).join(', ')
                    : user.surveyAnswers.immediate_needs}
                </Text>
              </View>
            )}
            {user.surveyAnswers.employment_status && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Employment</Text>
                <Text style={styles.summaryValue}>{user.surveyAnswers.employment_status}</Text>
              </View>
            )}
            {user.surveyAnswers.housing_status && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Housing</Text>
                <Text style={styles.summaryValue}>{user.surveyAnswers.housing_status}</Text>
              </View>
            )}
          </View>
        )}

        <PrivacySection />
        <SupportSection />

        <Pressable style={styles.logoutBtn} onPress={handleLogOut} android_ripple={{ color: FreepassColors.lightGray }}>
          <IconSymbol name="person.fill" size={20} color={FreepassColors.destructive} />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Pressable
          style={styles.deleteBtn}
          onPress={handleDeleteAccount}
          disabled={deleting}
          android_ripple={{ color: FreepassColors.lightGray }}>
          <Text style={styles.deleteText}>{deleting ? 'Deleting…' : 'Delete Account'}</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: FreepassColors.white },
  scroll: { flex: 1 },
  scrollContent: { padding: 24, paddingBottom: 48 },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: FreepassColors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarInitial: {
    fontSize: 36,
    fontWeight: '800',
    color: FreepassColors.white,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: FreepassColors.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 15,
    color: FreepassColors.textSecondary,
  },
  promptCard: {
    backgroundColor: FreepassColors.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  promptTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: FreepassColors.white,
    marginBottom: 8,
  },
  promptBody: {
    fontSize: 14,
    lineHeight: 21,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 16,
  },
  createAccountBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: FreepassColors.accentLight,
    paddingVertical: 14,
    borderRadius: 10,
  },
  createAccountText: {
    fontSize: 15,
    fontWeight: '700',
    color: FreepassColors.white,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: FreepassColors.textSecondary,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: FreepassColors.cardBg,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 4,
    borderRadius: 10,
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: FreepassColors.text,
    marginLeft: 14,
  },
  menuValue: {
    fontSize: 14,
    fontWeight: '600',
    color: FreepassColors.textSecondary,
    marginRight: 8,
  },
  menuValueOn: {
    color: FreepassColors.accent,
  },
  sectionNote: {
    fontSize: 12,
    lineHeight: 17,
    color: FreepassColors.textSecondary,
    marginTop: 6,
    paddingHorizontal: 4,
  },
  summaryRow: {
    backgroundColor: FreepassColors.cardBg,
    padding: 16,
    borderRadius: 10,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: FreepassColors.textSecondary,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 15,
    color: FreepassColors.text,
    lineHeight: 22,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    marginTop: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: FreepassColors.destructive,
  },
  deleteBtn: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  deleteText: {
    fontSize: 13,
    fontWeight: '500',
    color: FreepassColors.textSecondary,
    textDecorationLine: 'underline',
  },
  countBadge: {
    backgroundColor: FreepassColors.accent,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 24,
    alignItems: 'center',
    marginRight: 8,
  },
  countBadgeText: {
    color: FreepassColors.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
