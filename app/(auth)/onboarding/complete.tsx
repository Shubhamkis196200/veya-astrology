import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';

const TOTAL_STEPS = 8;

const API_URL = 'https://ennlryjggdoljgbqhttb.supabase.co/functions/v1/ai-chat';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVubmxyeWpnZ2RvbGpnYnFodHRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0Nzg3ODMsImV4cCI6MjA4NTA1NDc4M30.FOlCuYFogxXTdvgUTMw7Em4-dn2ANRRAHdf6WeJi3yY';

export default function CompleteScreen() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [insight, setInsight] = useState('');

  useEffect(() => {
    loadAndAnalyze();
  }, []);

  const loadAndAnalyze = async () => {
    const stored = await AsyncStorage.getItem('veya_onboarding');
    if (stored) {
      const parsed = JSON.parse(stored);
      setData(parsed);
      
      // Call Perplexity AI via edge function to generate initial insight
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${API_KEY}` },
          body: JSON.stringify({
            message: `Generate a brief, personalized cosmic welcome message for ${parsed.name}, a ${parsed.sunSign}. They're interested in: ${parsed.reasons?.join(', ')}. Methods: ${parsed.methodologies?.join(', ')}. Keep it mystical and encouraging, 2-3 sentences max.`,
            userData: { name: parsed.name, sunSign: parsed.sunSign }
          }),
        });
        const result = await res.json();
        setInsight(result.response || 'The stars welcome you on this cosmic journey.');
      } catch {
        setInsight('The universe has been waiting for you. Your cosmic journey begins now.');
      }
    }
    setLoading(false);
  };

  const handleComplete = async () => {
    // Save to main user storage
    if (data) {
      await AsyncStorage.setItem('veya_user', JSON.stringify({
        name: data.name,
        sign: data.sunSign,
        birthDate: data.birthDate,
        birthPlace: data.birthPlace,
        birthTime: data.birthTime,
        reasons: data.reasons,
        methodologies: data.methodologies,
        onboardingComplete: true
      }));
    }
    router.replace('/(tabs)');
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <LinearGradient colors={['#05051a', '#0d0d2b', '#1a0a2e']} style={StyleSheet.absoluteFill} />
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text style={styles.loadingText}>Consulting the cosmos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#05051a', '#0d0d2b', '#1a0a2e']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '100%' }]} />
          </View>
          <Text style={styles.progressText}>Complete!</Text>
        </Animated.View>

        <View style={styles.content}>
          <Animated.Text entering={FadeIn.duration(800)} style={styles.celebrateEmoji}>🎉</Animated.Text>
          <Animated.Text entering={FadeInDown.duration(600).delay(200)} style={styles.title}>
            Welcome, {data?.name}!
          </Animated.Text>
          
          <Animated.View entering={FadeInDown.duration(600).delay(400)} style={styles.signBadge}>
            <Text style={styles.signEmoji}>✨</Text>
            <Text style={styles.signText}>{data?.sunSign}</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.duration(600).delay(600)} style={styles.insightCard}>
            <LinearGradient 
              colors={['rgba(139,92,246,0.2)', 'rgba(139,92,246,0.05)']} 
              style={StyleSheet.absoluteFill} 
            />
            <Text style={styles.insightText}>{insight}</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.duration(600).delay(800)} style={styles.summary}>
            <Text style={styles.summaryTitle}>Your Profile</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Born</Text>
              <Text style={styles.summaryValue}>
                {data?.birthDate ? new Date(data.birthDate).toLocaleDateString() : 'Not set'}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Location</Text>
              <Text style={styles.summaryValue}>{data?.birthPlace || 'Not set'}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Interests</Text>
              <Text style={styles.summaryValue}>{data?.reasons?.length || 0} areas</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Methods</Text>
              <Text style={styles.summaryValue}>{data?.methodologies?.length || 0} selected</Text>
            </View>
          </Animated.View>
        </View>

        <Animated.View entering={FadeInUp.duration(600).delay(1000)} style={styles.footer}>
          <TouchableOpacity style={styles.btn} onPress={handleComplete}>
            <LinearGradient colors={['#8B5CF6', '#6D28D9']} style={StyleSheet.absoluteFill} />
            <Text style={styles.btnText}>Begin My Journey ✨</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#05051a' },
  loadingContainer: { justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: 'rgba(255,255,255,0.6)', fontSize: 16, marginTop: 16 },
  safe: { flex: 1 },
  progressContainer: { padding: 20, paddingTop: 10 },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#22C55E', borderRadius: 2 },
  progressText: { color: '#22C55E', fontSize: 12, marginTop: 8, textAlign: 'center', fontWeight: '600' },
  content: { flex: 1, alignItems: 'center', padding: 24, paddingTop: 16 },
  celebrateEmoji: { fontSize: 70, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 16, textAlign: 'center' },
  signBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(139,92,246,0.3)', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, marginBottom: 20 },
  signEmoji: { fontSize: 20 },
  signText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  insightCard: { width: '100%', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(139,92,246,0.3)', marginBottom: 24, overflow: 'hidden' },
  insightText: { color: 'rgba(255,255,255,0.9)', fontSize: 16, lineHeight: 24, textAlign: 'center', fontStyle: 'italic' },
  summary: { width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 16 },
  summaryTitle: { color: 'rgba(255,255,255,0.5)', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  summaryLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 14 },
  summaryValue: { color: '#fff', fontSize: 14, fontWeight: '500' },
  footer: { padding: 24 },
  btn: { borderRadius: 16, padding: 18, alignItems: 'center', overflow: 'hidden' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
