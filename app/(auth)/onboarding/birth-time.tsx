import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTheme } from '../../../src/providers/ThemeProvider';

const TOTAL_STEPS = 8;

export default function BirthTimeScreen() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const { colors } = theme;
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
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />}
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.backgroundInput }]}>
            <View style={[styles.progressFill, { width: `${(4/TOTAL_STEPS) * 100}%`, backgroundColor: colors.primary }]} />
          </View>
          <Text style={[styles.progressText, { color: colors.textMuted }]}>Step 4 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={[styles.backText, { color: colors.textSecondary }]}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🕐</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={[styles.title, { color: colors.text }]}>What time were you born?</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={[styles.subtitle, { color: colors.textSecondary }]}>
            This helps calculate your rising sign & houses
          </Animated.Text>

          {!unknownTime && (
            <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.pickerContainer}>
              {Platform.OS === 'android' && (
                <TouchableOpacity style={[styles.timeButton, { backgroundColor: colors.backgroundInput, borderColor: colors.border }]} onPress={() => setShowPicker(true)}>
                  <Text style={[styles.timeButtonText, { color: colors.text }]}>{formatTime(time)}</Text>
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
                  textColor={colors.text}
                  themeVariant={isDark ? 'dark' : 'light'}
                />
              )}
            </Animated.View>
          )}

          <Animated.View entering={FadeInUp.duration(500).delay(500)}>
            <TouchableOpacity 
              style={[styles.unknownBtn, { backgroundColor: colors.backgroundCard }, unknownTime && { backgroundColor: colors.primaryMuted }]}
              onPress={() => setUnknownTime(!unknownTime)}
            >
              <View style={[styles.checkbox, { borderColor: colors.textMuted }, unknownTime && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
                {unknownTime && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={[styles.unknownText, { color: colors.textSecondary }]}>I don't know my birth time</Text>
            </TouchableOpacity>
          </Animated.View>

          {unknownTime && (
            <Animated.View entering={FadeInUp.duration(300)} style={[styles.infoBox, { backgroundColor: `${colors.info}20`, borderLeftColor: colors.info }]}>
              <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                No worries! We'll use noon as a default. Your sun sign and many insights will still be accurate.
              </Text>
            </Animated.View>
          )}
        </View>

        <Animated.View entering={FadeInUp.duration(500).delay(600)} style={styles.footer}>
          <TouchableOpacity style={styles.btn} onPress={handleContinue}>
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={StyleSheet.absoluteFill} />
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
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emoji: { fontSize: 60, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 24 },
  pickerContainer: { width: '100%', alignItems: 'center', marginBottom: 24 },
  timeButton: { padding: 18, borderRadius: 16, width: '100%', alignItems: 'center', borderWidth: 1 },
  timeButtonText: { fontSize: 24, fontWeight: '600' },
  unknownBtn: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, gap: 12 },
  checkbox: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  unknownText: { fontSize: 16 },
  infoBox: { marginTop: 16, padding: 16, borderRadius: 12, borderLeftWidth: 3 },
  infoText: { fontSize: 14, lineHeight: 20 },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
