import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../../src/providers/ThemeProvider';

const { width } = Dimensions.get('window');
const TOTAL_STEPS = 8;

const REASONS = [
  { id: 'love', label: 'Love & Relationships', emoji: '💕', color: '#EC4899' },
  { id: 'career', label: 'Career & Success', emoji: '💼', color: '#F59E0B' },
  { id: 'health', label: 'Health & Wellness', emoji: '🌿', color: '#22C55E' },
  { id: 'finance', label: 'Finance & Wealth', emoji: '💰', color: '#10B981' },
  { id: 'family', label: 'Family & Home', emoji: '🏠', color: '#3B82F6' },
  { id: 'spirituality', label: 'Spirituality', emoji: '🧘', color: '#8B5CF6' },
  { id: 'growth', label: 'Personal Growth', emoji: '🌱', color: '#06B6D4' },
  { id: 'travel', label: 'Travel & Adventure', emoji: '✈️', color: '#F97316' },
];

export default function ReasonsScreen() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const [selected, setSelected] = useState<string[]>([]);

  const toggleReason = (id: string) => {
    setSelected(prev => 
      prev.includes(id) 
        ? prev.filter(r => r !== id) 
        : [...prev, id]
    );
  };

  const handleContinue = async () => {
    if (selected.length === 0) return;
    const data = JSON.parse(await AsyncStorage.getItem('veya_onboarding') || '{}');
    await AsyncStorage.setItem('veya_onboarding', JSON.stringify({ ...data, reasons: selected }));
    router.push('/(auth)/onboarding/methodology');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />}
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.backgroundInput }]}>
            <View style={[styles.progressFill, { width: `${(6/TOTAL_STEPS) * 100}%`, backgroundColor: colors.primary }]} />
          </View>
          <Text style={[styles.progressText, { color: colors.textMuted }]}>Step 6 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={[styles.backText, { color: colors.textSecondary }]}>← Back</Text>
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🎯</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={[styles.title, { color: colors.text }]}>What brings you here?</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={[styles.subtitle, { color: colors.textSecondary }]}>
            Select all areas you'd like cosmic guidance on
          </Animated.Text>

          <View style={styles.grid}>
            {REASONS.map((r, i) => (
              <Animated.View key={r.id} entering={FadeInUp.duration(400).delay(300 + i * 50)}>
                <TouchableOpacity
                  style={[
                    styles.card,
                    { backgroundColor: colors.backgroundCard },
                    selected.includes(r.id) && { borderColor: r.color, borderWidth: 2 }
                  ]}
                  onPress={() => toggleReason(r.id)}
                >
                  {selected.includes(r.id) && (
                    <LinearGradient colors={[`${r.color}30`, `${r.color}10`]} style={StyleSheet.absoluteFill} />
                  )}
                  <Text style={styles.cardEmoji}>{r.emoji}</Text>
                  <Text style={[styles.cardLabel, { color: selected.includes(r.id) ? r.color : colors.text }]}>
                    {r.label}
                  </Text>
                  {selected.includes(r.id) && (
                    <View style={[styles.checkBadge, { backgroundColor: r.color }]}>
                      <Text style={styles.checkText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {selected.length > 0 && (
            <Animated.Text entering={FadeInUp.duration(300)} style={[styles.selectedCount, { color: colors.textMuted }]}>
              {selected.length} area{selected.length > 1 ? 's' : ''} selected
            </Animated.Text>
          )}
        </ScrollView>

        <Animated.View entering={FadeInUp.duration(500).delay(700)} style={styles.footer}>
          <TouchableOpacity 
            style={[styles.btn, selected.length === 0 && styles.btnDisabled]} 
            onPress={handleContinue}
            disabled={selected.length === 0}
          >
            <LinearGradient 
              colors={selected.length > 0 ? [colors.primary, colors.primaryDark] : [colors.backgroundCard, colors.backgroundCard]} 
              style={StyleSheet.absoluteFill} 
            />
            <Text style={styles.btnText}>Continue</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  progressContainer: { padding: 20, paddingTop: 10 },
  progressBar: { height: 4, borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2 },
  progressText: { fontSize: 12, marginTop: 8, textAlign: 'center' },
  backBtn: { paddingHorizontal: 20 },
  backText: { fontSize: 16 },
  scrollContent: { padding: 24, paddingTop: 8 },
  emoji: { fontSize: 50, textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 15, textAlign: 'center', marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
  card: { width: (width - 60) / 2, padding: 20, borderRadius: 16, borderWidth: 2, borderColor: 'transparent', alignItems: 'center', overflow: 'hidden' },
  cardEmoji: { fontSize: 32, marginBottom: 8 },
  cardLabel: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  checkBadge: { position: 'absolute', top: 8, right: 8, width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  checkText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  selectedCount: { fontSize: 14, textAlign: 'center', marginTop: 16 },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
