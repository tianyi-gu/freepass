import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { LoadError } from '@/components/load-error';
import { FreepassHeader } from '@/components/freepass-header';
import { FreepassTabBar } from '@/components/freepass-tab-bar';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { FreepassColors } from '@/constants/theme';
import { courseLink } from '@/lib/course-content';
import { openWebUrl } from '@/lib/links';
import { supabase } from '@/lib/supabase';

const BANZAI_URL = 'https://fountainfund.banzai.org/wellness';

interface Course {
  id: string;
  name: string;
  description: string | null;
  course_type: string | null;
  web_link: string | null;
  video_link: string | null;
}

export default function LearningAcademyScreen() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(false);
    supabase
      .from('courses')
      .select('id, name, description, course_type, web_link, video_link')
      .eq('in_learning_academy', true)
      .eq('is_hidden', false)
      .order('display_order', { ascending: true, nullsFirst: false })
      .then(({ data, error: loadError }) => {
        setError(!!loadError);
        setCourses(data ?? []);
        setLoading(false);
      });
  }, [attempt]);

  return (
    <View style={styles.container}>
      <FreepassHeader showLogo showMenu showBack={false} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroImage}>
          <IconSymbol name="book.fill" size={48} color={FreepassColors.accentLight} />
        </View>

        <Text style={styles.fundLabel}>FREEPASS</Text>
        <Text style={styles.title}>Learning Academy</Text>
        <Text style={styles.body}>
          Explore self-guided courses on budgeting and building credit. The Fountain Fund supports
          FreePass and shares learning resources here.
        </Text>

        <Pressable
          style={styles.ctaBtn}
          onPress={() => openWebUrl(BANZAI_URL)}
          android_ripple={{ color: FreepassColors.primaryDark }}>
          <IconSymbol name="book.fill" size={20} color={FreepassColors.white} />
          <Text style={styles.ctaText}>Open Banzai lessons</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>Courses</Text>
        {loading ? (
          <ActivityIndicator color={FreepassColors.primary} style={{ marginTop: 20 }} />
        ) : error ? <LoadError label="Courses" onRetry={() => setAttempt((n) => n + 1)} /> : courses.length === 0 ? (
          <Text style={styles.emptyText}>No courses available yet.</Text>
        ) : (
          courses.map((c) => (
            <Pressable
              key={c.id}
              style={styles.courseCard}
              onPress={() => {
                // Course links come from the database — treat them as web
                // URLs only. Routing arbitrary DB text into the navigator
                // produced "Unmatched Route" screens for scheme-less URLs.
                const link = courseLink(c);
                if (link) openWebUrl(link);
                else router.push(`/course/${c.id}` as never);
              }}
              android_ripple={{ color: FreepassColors.lightGray }}>
              <View style={styles.courseImage}>
                <IconSymbol name="book.fill" size={28} color={FreepassColors.textSecondary} />
              </View>
              <View style={styles.courseContent}>
                <Text style={styles.courseName}>{c.name}</Text>
                {c.description && <Text style={styles.courseDesc} numberOfLines={2}>{c.description}</Text>}
                {c.course_type && <Text style={styles.courseType}>{c.course_type}</Text>}
              </View>
            </Pressable>
          ))
        )}

        <View style={styles.darkSection}>
          <Text style={styles.darkText}>
            Practice budgeting, compare housing costs, and learn how credit scores work
            with free Money Smart lessons from the FDIC.
          </Text>
          <Pressable
            style={styles.darkBtn}
            onPress={() => router.push('/money-smart' as never)}
            android_ripple={{ color: FreepassColors.primaryDark }}>
            <Text style={styles.ctaText}>Explore Money Smart</Text>
          </Pressable>
        </View>
      </ScrollView>
      <FreepassTabBar activeTab="courses" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: FreepassColors.white },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 60 },
  heroImage: {
    height: 160,
    backgroundColor: FreepassColors.offWhite,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  fundLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: FreepassColors.accent,
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: FreepassColors.primary,
    marginBottom: 12,
  },
  body: {
    fontSize: 15,
    color: FreepassColors.text,
    lineHeight: 24,
    marginBottom: 16,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: FreepassColors.primary,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  ctaText: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: '700',
    color: FreepassColors.white,
  },
  darkSection: {
    backgroundColor: FreepassColors.primary,
    borderRadius: 12,
    padding: 20,
    marginVertical: 20,
  },
  darkText: {
    fontSize: 15,
    color: FreepassColors.accentLight,
    lineHeight: 22,
    marginBottom: 16,
  },
  darkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: FreepassColors.accent,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: 'stretch',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: FreepassColors.primary,
    marginBottom: 16,
  },
  courseCard: {
    flexDirection: 'row',
    backgroundColor: FreepassColors.cardBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  courseImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: FreepassColors.lightGray,
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseContent: { flex: 1 },
  courseName: {
    fontSize: 17,
    fontWeight: '700',
    color: FreepassColors.text,
    marginBottom: 4,
  },
  courseDesc: {
    fontSize: 14,
    color: FreepassColors.textSecondary,
  },
  courseType: {
    fontSize: 12,
    fontWeight: '600',
    color: FreepassColors.accent,
    marginTop: 4,
  },
  emptyText: {
    fontSize: 15,
    color: FreepassColors.textSecondary,
    textAlign: 'center',
    marginTop: 20,
  },
});
