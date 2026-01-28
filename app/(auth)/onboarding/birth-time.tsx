import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import DateTimePicker from '@react-native-community/datetimepicker';

const TOTAL_STEPS = 8;

export default function BirthTimeScreen() {
  const router = useRouter();
  const [time, setTime] = useState(new Date(2000, 0, 1, 12, 0));
  const [showPicker, setShowPicker] = useState(Platform.OS === 'ios');
  const [unknownTime, setUnknownTime] = useState(false);

  const handleContinue = async () => {
    const data = JSON.parse(await AsyncStorage.getItem('veya_onboarding') || '{}');
    await AsyncStorage.setItem('veya_onboarding', JSON.stringify({ 
      ...data, 
      birthTime: unknownTime ? null : time.toISOString(),
      birthTimeUnknown: unknownTime
    }));
    router.push('/(auth)/onboarding/zodiac');
  };

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#05051a', '#0d0d2b', '#1a0a2e']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(4/TOTAL_STEPS) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>Step 4 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🕐</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={styles.title}>What time were you born?</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={styles.subtitle}>
            This helps calculate your rising sign & houses
          </Animated.Text>

          {!unknownTime && (
            <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.pickerContainer}>
              {Platform.OS === 'android' && (
                <TouchableOpacity style={styles.timeButton} onPress={() => setShowPicker(true)}>
                  <Text style={styles.timeButtonText}>{formatTime(time)}</Text>
                </TouchableOpacity>
              )}
              {showPicker && (
                <DateTimePicker
                  value={time}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(_, t) => {
                    if (Platform.OS === 'android') setShowPicker(false);
                    if (t) setTime(t);
                  }}
                  textColor="#fff"
                  themeVariant="dark"
                />
              )}
            </Animated.View>
          )}

          <Animated.View entering={FadeInUp.duration(500).delay(500)}>
            <TouchableOpacity 
              style={[styles.unknownBtn, unknownTime && styles.unknownBtnActive]}
              onPress={() => setUnknownTime(!unknownTime)}
            >
              <View style={[styles.checkbox, unknownTime && styles.checkboxActive]}>
                {unknownTime && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.unknownText}>I don't know my birth time</Text>
            </TouchableOpacity>
          </Animated.View>

          {unknownTime && (
            <Animated.View entering={FadeInUp.duration(300)} style={styles.infoBox}>
              <Text style={styles.infoText}>
                No worries! We'll use noon as a default. Your sun sign and many insights will still be accurate.
              </Text>
            </Animated.View>
          )}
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
  pickerContainer: { width: '100%', alignItems: 'center', marginBottom: 24 },
  timeButton: { backgroundColor: 'rgba(255,255,255,0.08)', padding: 18, borderRadius: 16, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  timeButtonText: { color: '#fff', fontSize: 24, fontWeight: '600' },
  unknownBtn: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, gap: 12 },
  unknownBtnActive: { backgroundColor: 'rgba(139,92,246,0.2)' },
  checkbox: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  checkboxActive: { backgroundColor: '#8B5CF6', borderColor: '#8B5CF6' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  unknownText: { color: 'rgba(255,255,255,0.8)', fontSize: 16 },
  infoBox: { marginTop: 16, padding: 16, backgroundColor: 'rgba(59,130,246,0.15)', borderRadius: 12, borderLeftWidth: 3, borderLeftColor: '#3B82F6' },
  infoText: { color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 20 },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
