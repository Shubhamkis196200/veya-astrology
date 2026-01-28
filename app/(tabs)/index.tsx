import { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDailyReading } from '../../src/services/ai';
import { Skeleton } from '../../src/components/Loading';
import { useTheme } from '../../src/providers/ThemeProvider';

interface ReadingData {
  reading: string;
  energy: number;
  luckyNumber: number;
  luckyColor: string;
}

export default function HomeScreen() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const [user, setUser] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [readingData, setReadingData] = useState<ReadingData | null>(null);

  useEffect(() => { loadUser(); }, []);
  useEffect(() => { if (user) fetchReading(); }, [user]);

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
        energy: 75, luckyNumber: 7, luckyColor: 'purple',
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
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && (
        <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />
      )}
      
      <SafeAreaView style={styles.safe}>
        <ScrollView 
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={[styles.greeting, { color: colors.text }]}>{greeting}, {user?.name || 'Stargazer'} ✨</Text>
              <Text style={[styles.date, { color: colors.textSecondary }]}>{dateStr}</Text>
            </View>
            {user?.sign && (
              <Text style={[styles.signBadge, { backgroundColor: colors.primaryMuted, color: colors.primaryLight }]}>
                {user.sign}
              </Text>
            )}
          </View>

          {/* Daily Reading Card */}
          <View style={[styles.card, { backgroundColor: `${colors.primary}15`, borderColor: `${colors.primary}30` }]}>
            <Text style={styles.cardIcon}>🔮</Text>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Your Daily Reading</Text>
            
            {loading ? (
              <View style={styles.loadingContent}>
                <Skeleton height={20} width="100%" />
                <Skeleton height={20} width="90%" />
                <Skeleton height={20} width="70%" />
              </View>
            ) : (
              <>
                <Text style={[styles.cardText, { color: colors.textSecondary }]}>{readingData?.reading}</Text>
                
                <View style={styles.statsRow}>
                  <View style={[styles.statItem, { backgroundColor: colors.backgroundCard }]}>
                    <Text style={[styles.statLabel, { color: colors.textMuted }]}>Lucky #</Text>
                    <Text style={[styles.statValue, { color: colors.text }]}>{readingData?.luckyNumber}</Text>
                  </View>
                  <View style={[styles.statItem, { backgroundColor: colors.backgroundCard }]}>
                    <Text style={[styles.statLabel, { color: colors.textMuted }]}>Color</Text>
                    <Text style={[styles.statValue, { color: colors.text, textTransform: 'capitalize' }]}>{readingData?.luckyColor}</Text>
                  </View>
                </View>
                
                <View style={styles.energyRow}>
                  <Text style={[styles.energyLabel, { color: colors.textMuted }]}>Energy Level</Text>
                  <View style={[styles.energyBar, { backgroundColor: colors.backgroundInput }]}>
                    <View style={[styles.energyFill, { width: `${readingData?.energy || 0}%`, backgroundColor: colors.primary }]} />
                  </View>
                  <Text style={[styles.energyValue, { color: colors.primaryLight }]}>{readingData?.energy}%</Text>
                </View>
              </>
            )}
          </View>

          {/* Quick Actions */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.actions}>
            {[
              { icon: 'chatbubble-ellipses', color: '#A855F7', bg: 'rgba(168,85,247,0.2)', label: 'Ask Veya', route: '/(tabs)/chat' },
              { icon: 'calendar', color: '#60A5FA', bg: 'rgba(96,165,250,0.2)', label: 'Forecast', route: '/(tabs)/forecast' },
              { icon: 'person', color: '#FBBF24', bg: 'rgba(251,191,36,0.2)', label: 'Profile', route: '/(tabs)/profile' },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={[styles.actionBtn, { backgroundColor: colors.backgroundCard }]} onPress={() => router.push(item.route as any)}>
                <View style={[styles.actionIcon, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon as any} size={24} color={item.color} />
                </View>
                <Text style={[styles.actionLabel, { color: colors.text }]}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Cosmic Tip */}
          <View style={[styles.tipCard, { backgroundColor: `${colors.warning}15`, borderColor: `${colors.warning}25` }]}>
            <Text style={styles.tipIcon}>💡</Text>
            <View style={styles.tipContent}>
              <Text style={[styles.tipTitle, { color: colors.warning }]}>Cosmic Tip</Text>
              <Text style={[styles.tipText, { color: colors.textSecondary }]}>Pull to refresh for new cosmic insights from the AI!</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  greeting: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  date: { fontSize: 14 },
  signBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, fontSize: 13, fontWeight: '600', overflow: 'hidden' },
  card: { borderRadius: 24, padding: 24, marginBottom: 24, borderWidth: 1 },
  cardIcon: { fontSize: 40, marginBottom: 12 },
  cardTitle: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  cardText: { fontSize: 16, lineHeight: 26, marginBottom: 16 },
  loadingContent: { gap: 12, marginBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  statItem: { flex: 1, padding: 12, borderRadius: 12, alignItems: 'center' },
  statLabel: { fontSize: 12, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: '600' },
  energyRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  energyLabel: { fontSize: 13, width: 80 },
  energyBar: { flex: 1, height: 8, borderRadius: 4 },
  energyFill: { height: '100%', borderRadius: 4 },
  energyValue: { fontSize: 14, fontWeight: '600', width: 40 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 16 },
  actions: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  actionBtn: { flex: 1, borderRadius: 20, padding: 16, alignItems: 'center' },
  actionIcon: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  actionLabel: { fontSize: 13, fontWeight: '500' },
  tipCard: { borderRadius: 16, padding: 16, flexDirection: 'row', gap: 14, borderWidth: 1 },
  tipIcon: { fontSize: 24 },
  tipContent: { flex: 1 },
  tipTitle: { fontSize: 15, fontWeight: '600', marginBottom: 4 },
  tipText: { fontSize: 14, lineHeight: 20 },
});
