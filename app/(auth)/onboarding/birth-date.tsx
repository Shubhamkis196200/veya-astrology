import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import DateTimePicker from '@react-native-community/datetimepicker';

const TOTAL_STEPS = 8;
const ZODIAC_SIGNS = [
  { sign: 'Aries', start: [3, 21], end: [4, 19], emoji: '♈' },
  { sign: 'Taurus', start: [4, 20], end: [5, 20], emoji: '♉' },
  { sign: 'Gemini', start: [5, 21], end: [6, 20], emoji: '♊' },
  { sign: 'Cancer', start: [6, 21], end: [7, 22], emoji: '♋' },
  { sign: 'Leo', start: [7, 23], end: [8, 22], emoji: '♌' },
  { sign: 'Virgo', start: [8, 23], end: [9, 22], emoji: '♍' },
  { sign: 'Libra', start: [9, 23], end: [10, 22], emoji: '♎' },
  { sign: 'Scorpio', start: [10, 23], end: [11, 21], emoji: '♏' },
  { sign: 'Sagittarius', start: [11, 22], end: [12, 21], emoji: '♐' },
  { sign: 'Capricorn', start: [12, 22], end: [1, 19], emoji: '♑' },
  { sign: 'Aquarius', start: [1, 20], end: [2, 18], emoji: '♒' },
  { sign: 'Pisces', start: [2, 19], end: [3, 20], emoji: '♓' },
];

function getZodiacSign(date: Date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  for (const z of ZODIAC_SIGNS) {
    const [sm, sd] = z.start;
    const [em, ed] = z.end;
    if (z.sign === 'Capricorn') {
      if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return z;
    } else if ((month === sm && day >= sd) || (month === em && day <= ed)) {
      return z;
    }
  }
  return ZODIAC_SIGNS[0];
}

export default function BirthDateScreen() {
  const router = useRouter();
  const [date, setDate] = useState(new Date(2000, 0, 1));
  const [showPicker, setShowPicker] = useState(Platform.OS === 'ios');

  const zodiac = getZodiacSign(date);

  const handleContinue = async () => {
    const data = JSON.parse(await AsyncStorage.getItem('veya_onboarding') || '{}');
    await AsyncStorage.setItem('veya_onboarding', JSON.stringify({ 
      ...data, 
      birthDate: date.toISOString(),
      calculatedSign: zodiac.sign 
    }));
    router.push('/(auth)/onboarding/birth-place');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#05051a', '#0d0d2b', '#1a0a2e']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(2/TOTAL_STEPS) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>Step 2 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🎂</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={styles.title}>When were you born?</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={styles.subtitle}>
            Your birth date reveals your sun sign
          </Animated.Text>

          <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.pickerContainer}>
            {Platform.OS === 'android' && (
              <TouchableOpacity style={styles.dateButton} onPress={() => setShowPicker(true)}>
                <Text style={styles.dateButtonText}>{date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</Text>
              </TouchableOpacity>
            )}
            {showPicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(_, d) => {
                  if (Platform.OS === 'android') setShowPicker(false);
                  if (d) setDate(d);
                }}
                maximumDate={new Date()}
                minimumDate={new Date(1920, 0, 1)}
                textColor="#fff"
                themeVariant="dark"
              />
            )}
          </Animated.View>

          <Animated.View entering={FadeInUp.duration(500).delay(500)} style={styles.zodiacPreview}>
            <Text style={styles.zodiacEmoji}>{zodiac.emoji}</Text>
            <Text style={styles.zodiacText}>{zodiac.sign}</Text>
          </Animated.View>
        </View>

        <Animated.View entering={FadeInUp.duration(500).delay(600)} style={styles.footer}>
          <TouchableOpacity style={styles.btn} onPress={handleContinue}>
            <LinearGradient colors={['#8B5CF6', '#6D28D9']} style={StyleSheet.absoluteFill} />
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
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emoji: { fontSize: 60, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginBottom: 24 },
  pickerContainer: { width: '100%', alignItems: 'center' },
  dateButton: { backgroundColor: 'rgba(255,255,255,0.08)', padding: 18, borderRadius: 16, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  dateButtonText: { color: '#fff', fontSize: 18 },
  zodiacPreview: { marginTop: 24, alignItems: 'center', backgroundColor: 'rgba(139,92,246,0.2)', padding: 16, borderRadius: 16, flexDirection: 'row', gap: 12 },
  zodiacEmoji: { fontSize: 32 },
  zodiacText: { color: '#fff', fontSize: 20, fontWeight: '600' },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
