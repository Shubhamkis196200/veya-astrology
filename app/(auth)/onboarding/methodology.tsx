import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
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
    <View style={styles.container}>
      <LinearGradient colors={['#05051a', '#0d0d2b', '#1a0a2e']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(7/TOTAL_STEPS) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>Step 7 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🔮</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={styles.title}>Choose your methods</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={styles.subtitle}>
            Select the astrological traditions that interest you
          </Animated.Text>

          <View style={styles.list}>
            {METHODOLOGIES.map((m, i) => (
              <Animated.View key={m.id} entering={FadeInUp.duration(400).delay(300 + i * 70)}>
                <TouchableOpacity
                  style={[
                    styles.card,
                    selected.includes(m.id) && styles.cardActive,
                    selected.includes(m.id) && { borderColor: m.color }
                  ]}
                  onPress={() => toggleMethod(m.id)}
                >
                  {selected.includes(m.id) && (
                    <LinearGradient 
                      colors={[`${m.color}20`, `${m.color}05`]} 
                      style={StyleSheet.absoluteFill} 
                    />
                  )}
                  <Text style={styles.cardEmoji}>{m.emoji}</Text>
                  <View style={styles.cardText}>
                    <Text style={[styles.cardLabel, selected.includes(m.id) && { color: m.color }]}>
                      {m.label}
                    </Text>
                    <Text style={styles.cardDesc}>{m.desc}</Text>
                  </View>
                  <View style={[styles.checkbox, selected.includes(m.id) && { backgroundColor: m.color, borderColor: m.color }]}>
                    {selected.includes(m.id) && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {selected.length > 0 && (
            <Animated.Text entering={FadeInUp.duration(300)} style={styles.selectedCount}>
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
  scrollContent: { padding: 24, paddingTop: 8, paddingBottom: 40 },
  emoji: { fontSize: 50, textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 26, fontWeight: '700', color: '#fff', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 15, color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginBottom: 24 },
  list: { gap: 12 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 2, borderColor: 'transparent', overflow: 'hidden' },
  cardActive: { borderWidth: 2 },
  cardEmoji: { fontSize: 32, marginRight: 14 },
  cardText: { flex: 1 },
  cardLabel: { color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 2 },
  cardDesc: { color: 'rgba(255,255,255,0.5)', fontSize: 13 },
  checkbox: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  selectedCount: { color: 'rgba(255,255,255,0.5)', fontSize: 14, textAlign: 'center', marginTop: 16 },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
