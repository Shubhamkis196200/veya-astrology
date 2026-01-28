import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/providers/ThemeProvider';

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
  const { theme, isDark } = useTheme();
  const { colors } = theme;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && (
        <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />
      )}
      
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>💎 Gem Shop</Text>
            <View style={[styles.balance, { backgroundColor: colors.primaryMuted }]}>
              <Ionicons name="diamond" size={18} color={colors.primaryLight} />
              <Text style={[styles.balanceText, { color: colors.primaryLight }]}>0</Text>
            </View>
          </View>

          {/* Gem Packs */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Buy Gems</Text>
          <View style={styles.packs}>
            {GEMS.map(pack => (
              <TouchableOpacity 
                key={pack.id} 
                style={[
                  styles.pack, 
                  { backgroundColor: colors.backgroundCard },
                  pack.popular && { borderWidth: 2, borderColor: colors.primary, backgroundColor: colors.primaryMuted }
                ]}
              >
                {pack.popular && (
                  <View style={[styles.popularBadge, { backgroundColor: colors.primary }]}>
                    <Text style={styles.popularText}>BEST VALUE</Text>
                  </View>
                )}
                <Text style={styles.packGems}>💎 {pack.gems}</Text>
                <Text style={[styles.packName, { color: colors.textSecondary }]}>{pack.name}</Text>
                <View style={[styles.packPriceBtn, { backgroundColor: colors.primary }]}>
                  <Text style={styles.packPrice}>{pack.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Premium Features */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Premium Features</Text>
          <View style={styles.features}>
            {FEATURES.map((f, i) => (
              <View key={i} style={[styles.feature, { backgroundColor: colors.backgroundCard }]}>
                <Text style={styles.featureIcon}>{f.icon}</Text>
                <Text style={[styles.featureName, { color: colors.text }]}>{f.name}</Text>
                <View style={[styles.featureCost, { backgroundColor: colors.primaryMuted }]}>
                  <Ionicons name="diamond" size={14} color={colors.primaryLight} />
                  <Text style={[styles.featureCostText, { color: colors.primaryLight }]}>{f.cost}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Info */}
          <View style={[styles.infoCard, { backgroundColor: colors.backgroundCard }]}>
            <Ionicons name="information-circle" size={20} color={colors.textMuted} />
            <Text style={[styles.infoText, { color: colors.textMuted }]}>Gems unlock premium features and extended readings. Your support helps us improve Veya!</Text>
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 24, fontWeight: '700' },
  balance: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  balanceText: { fontSize: 16, fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 16 },
  packs: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 32 },
  pack: { width: '47%', borderRadius: 20, padding: 16, alignItems: 'center' },
  popularBadge: { position: 'absolute', top: -10, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  popularText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  packGems: { fontSize: 28, marginBottom: 8 },
  packName: { fontSize: 14, marginBottom: 12 },
  packPriceBtn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12 },
  packPrice: { color: '#fff', fontSize: 15, fontWeight: '600' },
  features: { gap: 12, marginBottom: 24 },
  feature: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 16 },
  featureIcon: { fontSize: 24, marginRight: 14 },
  featureName: { flex: 1, fontSize: 15 },
  featureCost: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  featureCostText: { fontSize: 14, fontWeight: '600' },
  infoCard: { flexDirection: 'row', gap: 12, borderRadius: 14, padding: 14 },
  infoText: { flex: 1, fontSize: 13, lineHeight: 20 },
});
