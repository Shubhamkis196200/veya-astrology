import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const SIGN_EMOJIS: Record<string, string> = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋', Leo: '♌', Virgo: '♍',
  Libra: '♎', Scorpio: '♏', Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
};

export default function QuizScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [sign, setSign] = useState('');

  const saveAndContinue = async () => {
    await AsyncStorage.setItem('veya_user', JSON.stringify({ name, sign }));
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A12', '#1a1a2e', '#0A0A12']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        {step === 0 ? (
          <View style={styles.content}>
            <Text style={styles.emoji}>👋</Text>
            <Text style={styles.title}>What's your name?</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor="rgba(255,255,255,0.4)"
              autoFocus
            />
            <TouchableOpacity 
              style={[styles.btn, !name && styles.btnDisabled]} 
              onPress={() => setStep(1)}
              disabled={!name}
            >
              <Text style={styles.btnText}>Continue</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.signContent}>
            <Text style={styles.title}>Hi {name}! 🌟</Text>
            <Text style={styles.subtitle}>What's your zodiac sign?</Text>
            
            <View style={styles.signGrid}>
              {SIGNS.map(s => (
                <TouchableOpacity 
                  key={s}
                  style={[styles.signBtn, sign === s && styles.signBtnActive]}
                  onPress={() => setSign(s)}
                >
                  <Text style={styles.signEmoji}>{SIGN_EMOJIS[s]}</Text>
                  <Text style={[styles.signText, sign === s && styles.signTextActive]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <TouchableOpacity 
              style={[styles.btn, !sign && styles.btnDisabled, { marginTop: 24 }]} 
              onPress={saveAndContinue}
              disabled={!sign}
            >
              <LinearGradient colors={sign ? ['#8B5CF6', '#7C3AED'] : ['#333', '#222']} style={StyleSheet.absoluteFill} />
              <Text style={styles.btnText}>Start My Journey ✨</Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A12' },
  safe: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  signContent: { padding: 24, paddingTop: 60 },
  emoji: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.6)', marginBottom: 32, textAlign: 'center' },
  input: { width: '100%', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 16, padding: 18, fontSize: 18, color: '#fff', textAlign: 'center', marginBottom: 24 },
  btn: { backgroundColor: '#8B5CF6', borderRadius: 16, padding: 18, alignItems: 'center', width: '100%', overflow: 'hidden' },
  btnDisabled: { opacity: 0.5 },
  btnText: { fontSize: 17, fontWeight: '600', color: '#fff' },
  signGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },
  signBtn: { width: '30%', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 16, alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
  signBtnActive: { borderColor: '#8B5CF6', backgroundColor: 'rgba(139,92,246,0.2)' },
  signEmoji: { fontSize: 28, marginBottom: 8 },
  signText: { fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  signTextActive: { color: '#fff', fontWeight: '600' },
});
