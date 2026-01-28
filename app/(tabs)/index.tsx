import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const READINGS = [
  "The cosmos aligns in your favor today. Trust your intuition and embrace new opportunities.",
  "A powerful day for self-reflection. The stars encourage you to listen to your inner voice.",
  "Creative energy surrounds you. Express yourself freely and watch magic unfold.",
  "Relationships take center stage. Open your heart to meaningful connections.",
  "Financial opportunities emerge. Stay alert to signs from the universe.",
];

export default function HomeScreen() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [energy] = useState(65 + Math.floor(Math.random() * 30));

  useEffect(() => { loadUser(); }, []);

  const loadUser = async () => {
    const data = await AsyncStorage.getItem('veya_user');
    if (data) setUser(JSON.parse(data));
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const today = new Date();
  const greeting = today.getHours() < 12 ? 'Good morning' : today.getHours() < 18 ? 'Good afternoon' : 'Good evening';
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const reading = READINGS[today.getDate() % READINGS.length];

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
            <Text style={styles.cardText}>{reading}</Text>
            
            <View style={styles.energyRow}>
              <Text style={styles.energyLabel}>Energy Level</Text>
              <View style={styles.energyBar}>
                <View style={[styles.energyFill, { width: `${energy}%` }]} />
              </View>
              <Text style={styles.energyValue}>{energy}%</Text>
            </View>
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
              <Text style={styles.tipText}>Mercury is favorable today. Great time for important conversations!</Text>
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
  cardText: { fontSize: 16, color: 'rgba(255,255,255,0.85)', lineHeight: 26, marginBottom: 20 },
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
