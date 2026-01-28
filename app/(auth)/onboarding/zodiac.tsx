import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../../src/providers/ThemeProvider';

const { width } = Dimensions.get('window');
const TOTAL_STEPS = 8;

const ZODIAC_SIGNS = [
  { sign: 'Aries', emoji: '♈', element: 'Fire', color: '#EF4444', dates: 'Mar 21 - Apr 19' },
  { sign: 'Taurus', emoji: '♉', element: 'Earth', color: '#22C55E', dates: 'Apr 20 - May 20' },
  { sign: 'Gemini', emoji: '♊', element: 'Air', color: '#F59E0B', dates: 'May 21 - Jun 20' },
  { sign: 'Cancer', emoji: '♋', element: 'Water', color: '#3B82F6', dates: 'Jun 21 - Jul 22' },
  { sign: 'Leo', emoji: '♌', element: 'Fire', color: '#F97316', dates: 'Jul 23 - Aug 22' },
  { sign: 'Virgo', emoji: '♍', element: 'Earth', color: '#84CC16', dates: 'Aug 23 - Sep 22' },
  { sign: 'Libra', emoji: '♎', element: 'Air', color: '#EC4899', dates: 'Sep 23 - Oct 22' },
  { sign: 'Scorpio', emoji: '♏', element: 'Water', color: '#8B5CF6', dates: 'Oct 23 - Nov 21' },
  { sign: 'Sagittarius', emoji: '♐', element: 'Fire', color: '#9333EA', dates: 'Nov 22 - Dec 21' },
  { sign: 'Capricorn', emoji: '♑', element: 'Earth', color: '#6366F1', dates: 'Dec 22 - Jan 19' },
  { sign: 'Aquarius', emoji: '♒', element: 'Air', color: '#06B6D4', dates: 'Jan 20 - Feb 18' },
  { sign: 'Pisces', emoji: '♓', element: 'Water', color: '#14B8A6', dates: 'Feb 19 - Mar 20' },
];

export default function ZodiacScreen() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const [selectedSign, setSelectedSign] = useState('');
  const [calculatedSign, setCalculatedSign] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('veya_onboarding').then(d => {
      if (d) {
        const data = JSON.parse(d);
        if (data.calculatedSign) {
          setCalculatedSign(data.calculatedSign);
          setSelectedSign(data.calculatedSign);
        }
      }
    });
  }, []);

  const handleContinue = async () => {
    if (!selectedSign) return;
    const data = JSON.parse(await AsyncStorage.getItem('veya_onboarding') || '{}');
    await AsyncStorage.setItem('veya_onboarding', JSON.stringify({ ...data, sunSign: selectedSign }));
    router.push('/(auth)/onboarding/reasons');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />}
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.backgroundInput }]}>
            <View style={[styles.progressFill, { width: `${(5/TOTAL_STEPS) * 100}%`, backgroundColor: colors.primary }]} />
          </View>
          <Text style={[styles.progressText, { color: colors.textMuted }]}>Step 5 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={[styles.backText, { color: colors.textSecondary }]}>← Back</Text>
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>⭐</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={[styles.title, { color: colors.text }]}>Confirm your sun sign</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={[styles.subtitle, { color: colors.textSecondary }]}>
            {calculatedSign ? `Based on your birthday, you're a ${calculatedSign}` : 'Select your zodiac sign'}
          </Animated.Text>

          <View style={styles.grid}>
            {ZODIAC_SIGNS.map((z, i) => (
              <Animated.View key={z.sign} entering={FadeInUp.duration(400).delay(300 + i * 50)}>
                <TouchableOpacity
                  style={[
                    styles.signCard,
                    { backgroundColor: colors.backgroundCard },
                    selectedSign === z.sign && { borderColor: z.color, borderWidth: 2 }
                  ]}
                  onPress={() => setSelectedSign(z.sign)}
                >
                  {selectedSign === z.sign && (
                    <LinearGradient colors={[`${z.color}30`, `${z.color}10`]} style={StyleSheet.absoluteFill} />
                  )}
                  <Text style={styles.signEmoji}>{z.emoji}</Text>
                  <Text style={[styles.signName, { color: selectedSign === z.sign ? z.color : colors.text }]}>{z.sign}</Text>
                  <Text style={[styles.signDates, { color: colors.textMuted }]}>{z.dates}</Text>
                  {calculatedSign === z.sign && (
                    <View style={[styles.calculatedBadge, { backgroundColor: z.color }]}>
                      <Text style={styles.calculatedText}>Your Sign</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </ScrollView>

        <Animated.View entering={FadeInUp.duration(500).delay(800)} style={styles.footer}>
          <TouchableOpacity 
            style={[styles.btn, !selectedSign && styles.btnDisabled]} 
            onPress={handleContinue}
            disabled={!selectedSign}
          >
            <LinearGradient 
              colors={selectedSign ? [colors.primary, colors.primaryDark] : [colors.backgroundCard, colors.backgroundCard]} 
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
  signCard: { width: (width - 72) / 3, padding: 14, borderRadius: 16, borderWidth: 2, borderColor: 'transparent', alignItems: 'center', overflow: 'hidden' },
  signEmoji: { fontSize: 28, marginBottom: 4 },
  signName: { fontSize: 13, fontWeight: '600', marginBottom: 2 },
  signDates: { fontSize: 9 },
  calculatedBadge: { position: 'absolute', top: 4, right: 4, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  calculatedText: { color: '#fff', fontSize: 8, fontWeight: '700' },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
