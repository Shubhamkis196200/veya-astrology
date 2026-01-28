import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A12', '#1a1a2e', '#0A0A12']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <Text style={styles.emoji}>🔮</Text>
          <Text style={styles.title}>Veya</Text>
          <Text style={styles.subtitle}>Your Personal Astrologer</Text>
          
          <View style={styles.features}>
            <Text style={styles.feature}>✨ Daily cosmic readings</Text>
            <Text style={styles.feature}>💜 AI-powered insights</Text>
            <Text style={styles.feature}>🌙 Moon phase tracking</Text>
            <Text style={styles.feature}>⭐ Personalized forecasts</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.btn} onPress={() => router.push('/(auth)/quiz')}>
            <LinearGradient colors={['#8B5CF6', '#7C3AED']} style={StyleSheet.absoluteFill} start={{x:0,y:0}} end={{x:1,y:1}} />
            <Text style={styles.btnText}>Begin Your Journey</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A12' },
  safe: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emoji: { fontSize: 80, marginBottom: 16 },
  title: { fontSize: 48, fontWeight: '700', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 18, color: 'rgba(255,255,255,0.7)', marginBottom: 40 },
  features: { gap: 16 },
  feature: { fontSize: 16, color: 'rgba(255,255,255,0.8)' },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnText: { fontSize: 17, fontWeight: '600', color: '#fff' },
});
