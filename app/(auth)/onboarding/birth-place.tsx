import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const TOTAL_STEPS = 8;
const POPULAR_CITIES = [
  'New York, USA', 'Los Angeles, USA', 'London, UK', 'Mumbai, India', 
  'Delhi, India', 'Toronto, Canada', 'Sydney, Australia', 'Dubai, UAE',
  'Singapore', 'Hong Kong', 'Paris, France', 'Berlin, Germany'
];

export default function BirthPlaceScreen() {
  const router = useRouter();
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
    <View style={styles.container}>
      <LinearGradient colors={['#05051a', '#0d0d2b', '#1a0a2e']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(3/TOTAL_STEPS) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>Step 3 of {TOTAL_STEPS}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.emoji}>🌍</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={styles.title}>Where were you born?</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(500).delay(300)} style={styles.subtitle}>
            Your birth location affects your rising sign
          </Animated.Text>

          <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={place}
              onChangeText={(t) => { setPlace(t); setShowSuggestions(true); }}
              placeholder="City, Country"
              placeholderTextColor="rgba(255,255,255,0.3)"
              onFocus={() => setShowSuggestions(true)}
            />
          </Animated.View>

          {showSuggestions && (
            <Animated.View entering={FadeInUp.duration(300)} style={styles.suggestions}>
              <FlatList
                data={filteredCities.slice(0, 6)}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.suggestionItem} onPress={() => selectCity(item)}>
                    <Text style={styles.suggestionText}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={styles.suggestionList}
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
              colors={place.trim() ? ['#8B5CF6', '#6D28D9'] : ['#333', '#222']} 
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
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emoji: { fontSize: 60, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginBottom: 32 },
  inputContainer: { width: '100%', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  input: { padding: 18, fontSize: 18, color: '#fff', textAlign: 'center' },
  suggestions: { width: '100%', marginTop: 12, maxHeight: 250 },
  suggestionList: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12 },
  suggestionItem: { padding: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  suggestionText: { color: '#fff', fontSize: 16, textAlign: 'center' },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
