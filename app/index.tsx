import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function Index() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A12', '#1a1a2e', '#0A0A12']} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safe}>
        <Text style={styles.emoji}>🔮</Text>
        <Text style={styles.title}>Veya</Text>
        <Text style={styles.subtitle}>Your Personal Astrologer</Text>
        
        <Link href="/(auth)/welcome" asChild>
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>Get Started</Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/(tabs)" asChild>
          <TouchableOpacity style={styles.btnSecondary}>
            <Text style={styles.btnSecondaryText}>Skip to App</Text>
          </TouchableOpacity>
        </Link>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A12' },
  safe: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emoji: { fontSize: 80, marginBottom: 16 },
  title: { fontSize: 48, fontWeight: '700', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 18, color: 'rgba(255,255,255,0.7)', marginBottom: 48 },
  btn: { backgroundColor: '#8B5CF6', paddingHorizontal: 48, paddingVertical: 18, borderRadius: 16, marginBottom: 16 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  btnSecondary: { padding: 16 },
  btnSecondaryText: { color: 'rgba(255,255,255,0.5)', fontSize: 16 },
});
