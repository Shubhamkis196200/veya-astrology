import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { config } from '../../../src/config/env';
import { useTheme } from '../../../src/providers/ThemeProvider';

export default function CompleteScreen() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [insight, setInsight] = useState('');

  useEffect(() => { loadAndAnalyze(); }, []);

  const loadAndAnalyze = async () => {
    const stored = await AsyncStorage.getItem('veya_onboarding');
    if (stored) {
      const parsed = JSON.parse(stored);
      setData(parsed);
      
      try {
        const res = await fetch(config.api.aiChat, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json', 
            'Authorization': `Bearer ${config.supabase.anonKey}` 
          },
          body: JSON.stringify({
            message: `Generate a brief, personalized cosmic welcome message for ${parsed.name}, a ${parsed.sunSign}. They're interested in: ${parsed.reasons?.join(', ')}. Methods: ${parsed.methodologies?.join(', ')}. Keep it mystical and encouraging, 2-3 sentences max.`,
            userData: { name: parsed.name, sunSign: parsed.sunSign }
          }),
        });
        const result = await res.json();
        setInsight(result.response || 'The stars welcome you on this cosmic journey.');
      } catch {
        setInsight('The universe has been waiting for you. Your cosmic journey begins now.');
      }
    }
    setLoading(false);
  };

  const handleComplete = async () => {
    if (data) {
      await AsyncStorage.setItem('veya_user', JSON.stringify({
        name: data.name,
        sign: data.sunSign,
        birthDate: data.birthDate,
        birthPlace: data.birthPlace,
        birthTime: data.birthTime,
        reasons: data.reasons,
        methodologies: data.methodologies,
        onboardingComplete: true
      }));
    }
    router.replace('/(tabs)');
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer, { backgroundColor: colors.background }]}>
        {isDark && <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />}
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Consulting the cosmos...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />}
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.backgroundInput }]}>
            <View style={[styles.progressFill, { width: '100%', backgroundColor: colors.success }]} />
          </View>
          <Text style={[styles.progressText, { color: colors.success }]}>Complete!</Text>
        </Animated.View>

        <View style={styles.content}>
          <Animated.Text entering={FadeIn.duration(800)} style={styles.celebrateEmoji}>🎉</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(600).delay(200)} style={[styles.title, { color: colors.text }]}>
            Welcome, {data?.name}!
          </Animated.Text>
          
          <Animated.View entering={FadeInDown.duration(600).delay(400)} style={[styles.signBadge, { backgroundColor: colors.primaryMuted }]}>
            <Text style={styles.signEmoji}>✨</Text>
            <Text style={[styles.signText, { color: colors.text }]}>{data?.sunSign}</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.duration(600).delay(600)} style={[styles.insightCard, { borderColor: `${colors.primary}40` }]}>
            <LinearGradient colors={[`${colors.primary}25`, `${colors.primary}08`]} style={StyleSheet.absoluteFill} />
            <Text style={[styles.insightText, { color: colors.textSecondary }]}>{insight}</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.duration(600).delay(800)} style={[styles.summary, { backgroundColor: colors.backgroundCard }]}>
            <Text style={[styles.summaryTitle, { color: colors.textMuted }]}>Your Profile</Text>
            {[
              { label: 'Born', value: data?.birthDate ? new Date(data.birthDate).toLocaleDateString() : 'Not set' },
              { label: 'Location', value: data?.birthPlace || 'Not set' },
              { label: 'Interests', value: `${data?.reasons?.length || 0} areas` },
              { label: 'Methods', value: `${data?.methodologies?.length || 0} selected` },
            ].map((row, i) => (
              <View key={i} style={[styles.summaryRow, { borderBottomColor: colors.border }]}>
                <Text style={[styles.summaryLabel, { color: colors.textMuted }]}>{row.label}</Text>
                <Text style={[styles.summaryValue, { color: colors.text }]}>{row.value}</Text>
              </View>
            ))}
          </Animated.View>
        </View>

        <Animated.View entering={FadeInUp.duration(600).delay(1000)} style={styles.footer}>
          <TouchableOpacity style={styles.btn} onPress={handleComplete}>
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={StyleSheet.absoluteFill} />
            <Text style={styles.btnText}>Begin My Journey ✨</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: { justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontSize: 16, marginTop: 16 },
  safe: { flex: 1 },
  progressContainer: { padding: 20, paddingTop: 10 },
  progressBar: { height: 4, borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2 },
  progressText: { fontSize: 12, marginTop: 8, textAlign: 'center', fontWeight: '600' },
  content: { flex: 1, alignItems: 'center', padding: 24, paddingTop: 16 },
  celebrateEmoji: { fontSize: 70, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 16, textAlign: 'center' },
  signBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, marginBottom: 20 },
  signEmoji: { fontSize: 20 },
  signText: { fontSize: 18, fontWeight: '600' },
  insightCard: { width: '100%', padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 24, overflow: 'hidden' },
  insightText: { fontSize: 16, lineHeight: 24, textAlign: 'center', fontStyle: 'italic' },
  summary: { width: '100%', borderRadius: 16, padding: 16 },
  summaryTitle: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1 },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 14, fontWeight: '500' },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
