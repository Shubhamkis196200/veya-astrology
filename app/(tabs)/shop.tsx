import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const GEMS = [
  { id: 1, name: 'Starter Pack', gems: 50, price: '$0.99', popular: false },
  { id: 2, name: 'Explorer Pack', gems: 150, price: '$2.99', popular: true },
  { id: 3, name: 'Mystic Pack', gems: 500, price: '$7.99', popular: false },
  { id: 4, name: 'Celestial Pack', gems: 1200, price: '$14.99', popular: false },
];

const FEATURES = [
  { icon: '🔮', name: 'Extended Readings', cost: 10 },
  { icon: '🌙', name: 'Moon Rituals', cost: 15 },
  { icon: '💜', name: 'Love Compatibility', cost: 20 },
  { icon: '⭐', name: 'Birth Chart Analysis', cost: 25 },
];

export default function ShopScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A12', '#1a1a2e', '#0A0A12']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>💎 Gem Shop</Text>
            <View style={styles.balance}>
              <Ionicons name="diamond" size={18} color="#A78BFA" />
              <Text style={styles.balanceText}>0</Text>
            </View>
          </View>

          {/* Gem Packs */}
          <Text style={styles.sectionTitle}>Buy Gems</Text>
          <View style={styles.packs}>
            {GEMS.map(pack => (
              <TouchableOpacity key={pack.id} style={[styles.pack, pack.popular && styles.packPopular]}>
                {pack.popular && <View style={styles.popularBadge}><Text style={styles.popularText}>BEST VALUE</Text></View>}
                <Text style={styles.packGems}>💎 {pack.gems}</Text>
                <Text style={styles.packName}>{pack.name}</Text>
                <View style={styles.packPriceBtn}>
                  <Text style={styles.packPrice}>{pack.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Premium Features */}
          <Text style={styles.sectionTitle}>Premium Features</Text>
          <View style={styles.features}>
            {FEATURES.map((f, i) => (
              <View key={i} style={styles.feature}>
                <Text style={styles.featureIcon}>{f.icon}</Text>
                <Text style={styles.featureName}>{f.name}</Text>
                <View style={styles.featureCost}>
                  <Ionicons name="diamond" size={14} color="#A78BFA" />
                  <Text style={styles.featureCostText}>{f.cost}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Info */}
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={20} color="rgba(255,255,255,0.5)" />
            <Text style={styles.infoText}>Gems unlock premium features and extended readings. Your support helps us improve Veya!</Text>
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 24, fontWeight: '700', color: '#fff' },
  balance: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(139,92,246,0.2)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  balanceText: { color: '#A78BFA', fontSize: 16, fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 16 },
  packs: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 32 },
  pack: { width: '47%', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, padding: 16, alignItems: 'center' },
  packPopular: { borderWidth: 2, borderColor: '#8B5CF6', backgroundColor: 'rgba(139,92,246,0.1)' },
  popularBadge: { position: 'absolute', top: -10, backgroundColor: '#8B5CF6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  popularText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  packGems: { fontSize: 28, marginBottom: 8 },
  packName: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 12 },
  packPriceBtn: { backgroundColor: '#8B5CF6', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12 },
  packPrice: { color: '#fff', fontSize: 15, fontWeight: '600' },
  features: { gap: 12, marginBottom: 24 },
  feature: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: 16 },
  featureIcon: { fontSize: 24, marginRight: 14 },
  featureName: { flex: 1, fontSize: 15, color: '#fff' },
  featureCost: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(139,92,246,0.2)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  featureCostText: { color: '#A78BFA', fontSize: 14, fontWeight: '600' },
  infoCard: { flexDirection: 'row', gap: 12, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 14, padding: 14 },
  infoText: { flex: 1, fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 20 },
});
