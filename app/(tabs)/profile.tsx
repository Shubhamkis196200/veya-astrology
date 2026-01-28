import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A12', '#1a1a2e', '#0A0A12']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>{user?.sign ? SIGN_EMOJIS[user.sign] : '⭐'}</Text>
            </View>
            <Text style={styles.name}>{user?.name || 'Stargazer'}</Text>
            {user?.sign && <Text style={styles.sign}>{user.sign}</Text>}
          </View>

          {/* Sign Info */}
          {info && (
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Element</Text>
                <Text style={styles.infoValue}>{info.element}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Ruling Planet</Text>
                <Text style={styles.infoValue}>{info.planet}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Key Trait</Text>
                <Text style={styles.infoValue}>{info.trait}</Text>
              </View>
            </View>
          )}

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Days Active</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Readings</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>💎 0</Text>
              <Text style={styles.statLabel}>Gems</Text>
            </View>
          </View>

          {/* Menu Items */}
          <View style={styles.menu}>
            {[
              { icon: 'settings', label: 'Settings' },
              { icon: 'notifications', label: 'Notifications' },
              { icon: 'help-circle', label: 'Help & Support' },
              { icon: 'star', label: 'Rate Veya' },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={styles.menuItem}>
                <Ionicons name={item.icon as any} size={22} color="rgba(255,255,255,0.7)" />
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Sign Out */}
          <TouchableOpacity style={styles.signOutBtn} onPress={signOut}>
            <Ionicons name="log-out" size={20} color="#EF4444" />
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={styles.version}>Veya v3.0</Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A12' },
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 100 },
  profileCard: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(139,92,246,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 16, borderWidth: 3, borderColor: 'rgba(139,92,246,0.4)' },
  avatarEmoji: { fontSize: 44 },
  name: { fontSize: 26, fontWeight: '700', color: '#fff', marginBottom: 4 },
  sign: { fontSize: 16, color: '#A78BFA' },
  infoCard: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, padding: 20, marginBottom: 20 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.08)' },
  infoLabel: { fontSize: 14, color: 'rgba(255,255,255,0.5)' },
  infoValue: { fontSize: 14, color: '#fff', fontWeight: '500' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  stat: { flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 4 },
  statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.5)' },
  menu: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, marginBottom: 24, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  menuLabel: { flex: 1, fontSize: 15, color: '#fff' },
  signOutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: 14, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)' },
  signOutText: { fontSize: 15, color: '#EF4444', fontWeight: '600' },
  version: { textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 16 },
});
