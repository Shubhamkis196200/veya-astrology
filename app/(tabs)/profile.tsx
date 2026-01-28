import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../src/providers/ThemeProvider';

const SIGN_EMOJIS: Record<string, string> = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋', Leo: '♌', Virgo: '♍',
  Libra: '♎', Scorpio: '♏', Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
};

const SIGN_INFO: Record<string, { element: string; planet: string; trait: string }> = {
  Aries: { element: 'Fire 🔥', planet: 'Mars', trait: 'Bold & Ambitious' },
  Taurus: { element: 'Earth 🌍', planet: 'Venus', trait: 'Reliable & Patient' },
  Gemini: { element: 'Air 💨', planet: 'Mercury', trait: 'Curious & Adaptable' },
  Cancer: { element: 'Water 💧', planet: 'Moon', trait: 'Nurturing & Intuitive' },
  Leo: { element: 'Fire 🔥', planet: 'Sun', trait: 'Confident & Creative' },
  Virgo: { element: 'Earth 🌍', planet: 'Mercury', trait: 'Analytical & Helpful' },
  Libra: { element: 'Air 💨', planet: 'Venus', trait: 'Diplomatic & Graceful' },
  Scorpio: { element: 'Water 💧', planet: 'Pluto', trait: 'Intense & Passionate' },
  Sagittarius: { element: 'Fire 🔥', planet: 'Jupiter', trait: 'Adventurous & Optimistic' },
  Capricorn: { element: 'Earth 🌍', planet: 'Saturn', trait: 'Disciplined & Wise' },
  Aquarius: { element: 'Air 💨', planet: 'Uranus', trait: 'Innovative & Unique' },
  Pisces: { element: 'Water 💧', planet: 'Neptune', trait: 'Dreamy & Compassionate' },
};

export default function ProfileScreen() {
  const router = useRouter();
  const { theme, isDark, toggleTheme } = useTheme();
  const { colors } = theme;
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    AsyncStorage.getItem('veya_user').then(d => d && setUser(JSON.parse(d)));
  }, []);

  const signOut = () => {
    Alert.alert('Sign Out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: async () => {
        await AsyncStorage.removeItem('veya_user');
        router.replace('/(auth)/welcome');
      }},
    ]);
  };

  const info = user?.sign ? SIGN_INFO[user.sign] : null;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && (
        <LinearGradient 
          colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} 
          style={StyleSheet.absoluteFill} 
        />
      )}
      
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={[styles.avatar, { backgroundColor: `${colors.primary}20`, borderColor: `${colors.primary}40` }]}>
              <Text style={styles.avatarEmoji}>{user?.sign ? SIGN_EMOJIS[user.sign] : '⭐'}</Text>
            </View>
            <Text style={[styles.name, { color: colors.text }]}>{user?.name || 'Stargazer'}</Text>
            {user?.sign && <Text style={[styles.sign, { color: colors.primaryLight }]}>{user.sign}</Text>}
          </View>

          {/* Sign Info */}
          {info && (
            <View style={[styles.infoCard, { backgroundColor: colors.backgroundCard }]}>
              <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Element</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>{info.element}</Text>
              </View>
              <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Ruling Planet</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>{info.planet}</Text>
              </View>
              <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Key Trait</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>{info.trait}</Text>
              </View>
            </View>
          )}

          {/* Stats */}
          <View style={styles.statsRow}>
            {[
              { value: '0', label: 'Days Active' },
              { value: '0', label: 'Readings' },
              { value: '💎 0', label: 'Gems' },
            ].map((stat, i) => (
              <View key={i} style={[styles.stat, { backgroundColor: colors.backgroundCard }]}>
                <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Theme Toggle */}
          <View style={[styles.themeCard, { backgroundColor: colors.backgroundCard }]}>
            <View style={styles.themeInfo}>
              <Ionicons name={isDark ? 'moon' : 'sunny'} size={24} color={colors.primary} />
              <View style={styles.themeText}>
                <Text style={[styles.themeTitle, { color: colors.text }]}>Dark Mode</Text>
                <Text style={[styles.themeDesc, { color: colors.textMuted }]}>
                  {isDark ? 'Cosmic dark theme' : 'Light editorial theme'}
                </Text>
              </View>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>

          {/* Menu Items */}
          <View style={[styles.menu, { backgroundColor: colors.backgroundCard }]}>
            {[
              { icon: 'settings', label: 'Settings' },
              { icon: 'notifications', label: 'Notifications' },
              { icon: 'help-circle', label: 'Help & Support' },
              { icon: 'star', label: 'Rate Veya' },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={[styles.menuItem, { borderBottomColor: colors.border }]}>
                <Ionicons name={item.icon as any} size={22} color={colors.textSecondary} />
                <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Sign Out */}
          <TouchableOpacity style={styles.signOutBtn} onPress={signOut}>
            <Ionicons name="log-out" size={20} color={colors.error} />
            <Text style={[styles.signOutText, { color: colors.error }]}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={[styles.version, { color: colors.textDisabled }]}>Veya v4.0</Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 100 },
  profileCard: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 100, height: 100, borderRadius: 50, alignItems: 'center', justifyContent: 'center', marginBottom: 16, borderWidth: 3 },
  avatarEmoji: { fontSize: 44 },
  name: { fontSize: 26, fontWeight: '700', marginBottom: 4 },
  sign: { fontSize: 16 },
  infoCard: { borderRadius: 20, padding: 20, marginBottom: 20 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1 },
  infoLabel: { fontSize: 14 },
  infoValue: { fontSize: 14, fontWeight: '500' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  stat: { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  statLabel: { fontSize: 12 },
  themeCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 16, marginBottom: 20 },
  themeInfo: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  themeText: { gap: 2 },
  themeTitle: { fontSize: 16, fontWeight: '600' },
  themeDesc: { fontSize: 13 },
  menu: { borderRadius: 20, marginBottom: 24, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14, borderBottomWidth: 1 },
  menuLabel: { flex: 1, fontSize: 15 },
  signOutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: 14, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)' },
  signOutText: { fontSize: 15, fontWeight: '600' },
  version: { textAlign: 'center', fontSize: 12, marginTop: 16 },
});
