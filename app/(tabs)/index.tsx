import { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDailyReading } from '../../src/services/ai';
import { Skeleton } from '../../src/components/Loading';

interface ReadingData {
  reading: string;
  energy: number;
  luckyNumber: number;
  luckyColor: string;
}

export default function HomeScreen() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [readingData, setReadingData] = useState<ReadingData | null>(null);

  useEffect(() => { 
    loadUser(); 
  }, []);

  useEffect(() => {
    if (user) {
      fetchReading();
    }
  }, [user]);

  const loadUser = async () => {
    const data = await AsyncStorage.getItem('veya_user');
    if (data) setUser(JSON.parse(data));
    else setLoading(false);
  };

  const fetchReading = async () => {
    setLoading(true);
    try {
      const reading = await getDailyReading({
        name: user?.name || 'Friend',
        sunSign: user?.sign || 'Aries',
        reasons: user?.reasons,
        methodologies: user?.methodologies,
      });
      setReadingData(reading);
    } catch (error) {
      console.error('Error fetching reading:', error);
      setReadingData({
        reading: 'The cosmos aligns in your favor today. Trust your intuition.',
        energy: 75,
        luckyNumber: 7,
        luckyColor: 'purple',
      });
    }
    setLoading(false);
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchReading();
    setRefreshing(false);
  }, [user]);

  const today = new Date();
  const greeting = today.getHours() < 12 ? 'Good morning' : today.getHours() < 18 ? 'Good afternoon' : 'Good evening';
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A12', '#1a1a2e', '#0A0A12']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <ScrollView 
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#8B5CF6" />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>{greeting}, {user?.name || 'Stargazer'} ✨</Text>
              <Text style={styles.date}>{dateStr}</Text>
            </View>
            {user?.sign && <Text style={styles.signBadge}>{user.sign}</Text>}
          </View>

          {/* Daily Reading Card */}
          <View style={styles.card}>
            <Text style={styles.cardIcon}>🔮</Text>
            <Text style={styles.cardTitle}>Your Daily Reading</Text>
            
            {loading ? (
              <View style={styles.loadingContent}>
                <Skeleton height={20} width="100%" />
                <Skeleton height={20} width="90%" />
                <Skeleton height={20} width="70%" />
              </View>
            ) : (
              <>
                <Text style={styles.cardText}>{readingData?.reading}</Text>
                
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Lucky #</Text>
                    <Text style={styles.statValue}>{readingData?.luckyNumber}</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Color</Text>
                    <Text style={[styles.statValue, { textTransform: 'capitalize' }]}>{readingData?.luckyColor}</Text>
                  </View>
                </View>
                
                <View style={styles.energyRow}>
                  <Text style={styles.energyLabel}>Energy Level</Text>
                  <View style={styles.energyBar}>
                    <View style={[styles.energyFill, { width: `${readingData?.energy || 0}%` }]} />
                  </View>
                  <Text style={styles.energyValue}>{readingData?.energy}%</Text>
                </View>
              </>
            )}
          </View>

          {/* Quick Actions */}
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionBtn} onPress={() => router.push('/(tabs)/chat')}>
              <View style={[styles.actionIcon, { backgroundColor: 'rgba(168,85,247,0.2)' }]}>
                <Ionicons name="chatbubble-ellipses" size={24} color="#A855F7" />
              </View>
              <Text style={styles.actionLabel}>Ask Veya</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => router.push('/(tabs)/forecast')}>
              <View style={[styles.actionIcon, { backgroundColor: 'rgba(96,165,250,0.2)' }]}>
                <Ionicons name="calendar" size={24} color="#60A5FA" />
              </View>
              <Text style={styles.actionLabel}>Forecast</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => router.push('/(tabs)/profile')}>
              <View style={[styles.actionIcon, { backgroundColor: 'rgba(251,191,36,0.2)' }]}>
                <Ionicons name="person" size={24} color="#FBBF24" />
              </View>
              <Text style={styles.actionLabel}>Profile</Text>
            </TouchableOpacity>
          </View>

          {/* Cosmic Tip */}
          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Cosmic Tip</Text>
              <Text style={styles.tipText}>Pull to refresh for new cosmic insights from the AI!</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A12' },
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  greeting: { fontSize: 24, fontWeight: '700', color: '#fff', marginBottom: 4 },
  date: { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
  signBadge: { backgroundColor: 'rgba(139,92,246,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, color: '#A78BFA', fontSize: 13, fontWeight: '600', overflow: 'hidden' },
  card: { backgroundColor: 'rgba(139,92,246,0.12)', borderRadius: 24, padding: 24, marginBottom: 24, borderWidth: 1, borderColor: 'rgba(139,92,246,0.25)' },
  cardIcon: { fontSize: 40, marginBottom: 12 },
  cardTitle: { fontSize: 20, fontWeight: '700', color: '#fff', marginBottom: 12 },
  cardText: { fontSize: 16, color: 'rgba(255,255,255,0.85)', lineHeight: 26, marginBottom: 16 },
  loadingContent: { gap: 12, marginBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  statItem: { flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 12, alignItems: 'center' },
  statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 4 },
  statValue: { fontSize: 18, color: '#fff', fontWeight: '600' },
  energyRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  energyLabel: { fontSize: 13, color: 'rgba(255,255,255,0.5)', width: 80 },
  energyBar: { flex: 1, height: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4 },
  energyFill: { height: '100%', backgroundColor: '#8B5CF6', borderRadius: 4 },
  energyValue: { fontSize: 14, color: '#A78BFA', fontWeight: '600', width: 40 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 16 },
  actions: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  actionBtn: { flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, padding: 16, alignItems: 'center' },
  actionIcon: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  actionLabel: { fontSize: 13, color: '#fff', fontWeight: '500' },
  tipCard: { backgroundColor: 'rgba(251,191,36,0.1)', borderRadius: 16, padding: 16, flexDirection: 'row', gap: 14, borderWidth: 1, borderColor: 'rgba(251,191,36,0.2)' },
  tipIcon: { fontSize: 24 },
  tipContent: { flex: 1 },
  tipTitle: { fontSize: 15, fontWeight: '600', color: '#FBBF24', marginBottom: 4 },
  tipText: { fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 20 },
});
