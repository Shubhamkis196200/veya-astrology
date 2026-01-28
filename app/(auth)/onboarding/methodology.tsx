import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../../src/providers/ThemeProvider';

const TOTAL_STEPS = 8;

const METHODOLOGIES = [
  { id: 'western', label: 'Western Astrology', emoji: '🌟', color: '#8B5CF6', desc: 'Sun signs & planets' },
  { id: 'vedic', label: 'Vedic (Jyotish)', emoji: '🕉️', color: '#F59E0B', desc: 'Ancient Indian system' },
  { id: 'chinese', label: 'Chinese Zodiac', emoji: '🐉', color: '#EF4444', desc: '12-year animal cycle' },
  { id: 'numerology', label: 'Numerology', emoji: '🔢', color: '#3B82F6', desc: 'Numbers & destiny' },
  { id: 'tarot', label: 'Tarot', emoji: '🃏', color: '#EC4899', desc: 'Card-based insights' },
  { id: 'mayan', label: 'Mayan Astrology', emoji: '🗿', color: '#22C55E', desc: 'Mesoamerican calendar' },
];

export default function MethodologyScreen() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const [selected, setSelected] = useState<string[]>(['western']);

  const toggleMethod = (id: string) => {
    setSelected(prev => 
      prev.includes(id) 
        ? prev.filter(m => m !== id) 
        : [...prev, id]
    );
  };

  const handleContinue = async () => {
    if (selected.length === 0) return;
    const data = JSON.parse(await AsyncStorage.getItem('veya_onboarding') || '{}');
    await AsyncStorage.setItem('veya_onboarding', JSON.stringify({ ...data, methodologies: selected }));
    router.push('/(auth)/onboarding/complete');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />}
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.backgroundInput }]}>
            <View style={[styles.progressFill, { width: `${(7/TOTAL_STEPS) * 100}%`, backgroundColor: colors.primary }]} />
          </View>
          <Text style={[styles.progressText, { color: colors.textMuted }]}>Step 7 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={[styles.backText, { color: colors.textSecondary }]}>← Back</Text>
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🔮</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={[styles.title, { color: colors.text }]}>Choose your methods</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={[styles.subtitle, { color: colors.textSecondary }]}>
            Select the astrological traditions that interest you
          </Animated.Text>

          <View style={styles.list}>
            {METHODOLOGIES.map((m, i) => (
              <Animated.View key={m.id} entering={FadeInUp.duration(400).delay(300 + i * 70)}>
                <TouchableOpacity
                  style={[
                    styles.card,
                    { backgroundColor: colors.backgroundCard },
                    selected.includes(m.id) && { borderColor: m.color, borderWidth: 2 }
                  ]}
                  onPress={() => toggleMethod(m.id)}
                >
                  {selected.includes(m.id) && (
                    <LinearGradient colors={[`${m.color}20`, `${m.color}05`]} style={StyleSheet.absoluteFill} />
                  )}
                  <Text style={styles.cardEmoji}>{m.emoji}</Text>
                  <View style={styles.cardText}>
                    <Text style={[styles.cardLabel, { color: selected.includes(m.id) ? m.color : colors.text }]}>
                      {m.label}
                    </Text>
                    <Text style={[styles.cardDesc, { color: colors.textMuted }]}>{m.desc}</Text>
                  </View>
                  <View style={[styles.checkbox, { borderColor: colors.textMuted }, selected.includes(m.id) && { backgroundColor: m.color, borderColor: m.color }]}>
                    {selected.includes(m.id) && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {selected.length > 0 && (
            <Animated.Text entering={FadeInUp.duration(300)} style={[styles.selectedCount, { color: colors.textMuted }]}>
              {selected.length} method{selected.length > 1 ? 's' : ''} selected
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
  scrollContent: { padding: 24, paddingTop: 8, paddingBottom: 40 },
  emoji: { fontSize: 50, textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 15, textAlign: 'center', marginBottom: 24 },
  list: { gap: 12 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 2, borderColor: 'transparent', overflow: 'hidden' },
  cardEmoji: { fontSize: 32, marginRight: 14 },
  cardText: { flex: 1 },
  cardLabel: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
  cardDesc: { fontSize: 13 },
  checkbox: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  selectedCount: { fontSize: 14, textAlign: 'center', marginTop: 16 },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
