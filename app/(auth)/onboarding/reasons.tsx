import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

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
    <View style={styles.container}>
      <LinearGradient colors={['#05051a', '#0d0d2b', '#1a0a2e']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(6/TOTAL_STEPS) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>Step 6 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🎯</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={styles.title}>What brings you here?</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={styles.subtitle}>
            Select all areas you'd like cosmic guidance on
          </Animated.Text>

          <View style={styles.grid}>
            {REASONS.map((r, i) => (
              <Animated.View key={r.id} entering={FadeInUp.duration(400).delay(300 + i * 50)}>
                <TouchableOpacity
                  style={[
                    styles.card,
                    selected.includes(r.id) && styles.cardActive,
                    selected.includes(r.id) && { borderColor: r.color }
                  ]}
                  onPress={() => toggleReason(r.id)}
                >
                  {selected.includes(r.id) && (
                    <LinearGradient 
                      colors={[`${r.color}30`, `${r.color}10`]} 
                      style={StyleSheet.absoluteFill} 
                    />
                  )}
                  <Text style={styles.cardEmoji}>{r.emoji}</Text>
                  <Text style={[styles.cardLabel, selected.includes(r.id) && { color: r.color }]}>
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
            <Animated.Text entering={FadeInUp.duration(300)} style={styles.selectedCount}>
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
              colors={selected.length > 0 ? ['#8B5CF6', '#6D28D9'] : ['#333', '#222']} 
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
  container: { flex: 1, backgroundColor: '#05051a' },
  safe: { flex: 1 },
  progressContainer: { padding: 20, paddingTop: 10 },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#8B5CF6', borderRadius: 2 },
  progressText: { color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 8, textAlign: 'center' },
  backBtn: { paddingHorizontal: 20 },
  backText: { color: 'rgba(255,255,255,0.6)', fontSize: 16 },
  scrollContent: { padding: 24, paddingTop: 8 },
  emoji: { fontSize: 50, textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 26, fontWeight: '700', color: '#fff', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 15, color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
  card: { width: (width - 60) / 2, padding: 20, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 2, borderColor: 'transparent', alignItems: 'center', overflow: 'hidden' },
  cardActive: { borderWidth: 2 },
  cardEmoji: { fontSize: 32, marginBottom: 8 },
  cardLabel: { color: '#fff', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  checkBadge: { position: 'absolute', top: 8, right: 8, width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  checkText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  selectedCount: { color: 'rgba(255,255,255,0.5)', fontSize: 14, textAlign: 'center', marginTop: 16 },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
