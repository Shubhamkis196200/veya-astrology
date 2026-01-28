import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useTheme } from '../../../src/providers/ThemeProvider';

const TOTAL_STEPS = 8;
const POPULAR_CITIES = [
  'New York, USA', 'Los Angeles, USA', 'London, UK', 'Mumbai, India', 
  'Delhi, India', 'Toronto, Canada', 'Sydney, Australia', 'Dubai, UAE',
  'Singapore', 'Hong Kong', 'Paris, France', 'Berlin, Germany'
];

export default function BirthPlaceScreen() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const [place, setPlace] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredCities = place.length > 0 
    ? POPULAR_CITIES.filter(c => c.toLowerCase().includes(place.toLowerCase()))
    : POPULAR_CITIES;

  const handleContinue = async () => {
    if (!place.trim()) return;
    const data = JSON.parse(await AsyncStorage.getItem('veya_onboarding') || '{}');
    await AsyncStorage.setItem('veya_onboarding', JSON.stringify({ ...data, birthPlace: place.trim() }));
    router.push('/(auth)/onboarding/birth-time');
  };

  const selectCity = (city: string) => {
    setPlace(city);
    setShowSuggestions(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />}
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.backgroundInput }]}>
            <View style={[styles.progressFill, { width: `${(3/TOTAL_STEPS) * 100}%`, backgroundColor: colors.primary }]} />
          </View>
          <Text style={[styles.progressText, { color: colors.textMuted }]}>Step 3 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={[styles.backText, { color: colors.textSecondary }]}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🌍</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={[styles.title, { color: colors.text }]}>Where were you born?</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your birth location affects your rising sign
          </Animated.Text>

          <Animated.View entering={FadeInUp.duration(500).delay(400)} style={[styles.inputContainer, { backgroundColor: colors.backgroundInput, borderColor: colors.border }]}>
            <TextInput
              style={[styles.input, { color: colors.text }]}
              value={place}
              onChangeText={(t) => { setPlace(t); setShowSuggestions(true); }}
              placeholder="City, Country"
              placeholderTextColor={colors.textMuted}
              onFocus={() => setShowSuggestions(true)}
            />
          </Animated.View>

          {showSuggestions && (
            <Animated.View entering={FadeInUp.duration(300)} style={styles.suggestions}>
              <FlatList
                data={filteredCities.slice(0, 6)}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity style={[styles.suggestionItem, { borderBottomColor: colors.border }]} onPress={() => selectCity(item)}>
                    <Text style={[styles.suggestionText, { color: colors.text }]}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={[styles.suggestionList, { backgroundColor: colors.backgroundCard }]}
              />
            </Animated.View>
          )}
        </View>

        <Animated.View entering={FadeInUp.duration(500).delay(500)} style={styles.footer}>
          <TouchableOpacity 
            style={[styles.btn, !place.trim() && styles.btnDisabled]} 
            onPress={handleContinue}
            disabled={!place.trim()}
          >
            <LinearGradient 
              colors={place.trim() ? [colors.primary, colors.primaryDark] : [colors.backgroundCard, colors.backgroundCard]} 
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
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emoji: { fontSize: 60, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 32 },
  inputContainer: { width: '100%', borderRadius: 16, borderWidth: 1 },
  input: { padding: 18, fontSize: 18, textAlign: 'center' },
  suggestions: { width: '100%', marginTop: 12, maxHeight: 250 },
  suggestionList: { borderRadius: 12 },
  suggestionItem: { padding: 14, borderBottomWidth: 1 },
  suggestionText: { fontSize: 16, textAlign: 'center' },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
