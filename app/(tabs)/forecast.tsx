import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MOODS = ['✨', '🌙', '🔥', '💫', '⭐', '🌸', '🌟'];
const FORECASTS = [
  { energy: 78, text: 'Great for new beginnings and taking initiative.' },
  { energy: 65, text: 'A day for rest, reflection, and inner peace.' },
  { energy: 85, text: 'Creative energy peaks. Express yourself!' },
  { energy: 72, text: 'Focus on relationships and connections.' },
  { energy: 90, text: 'Career opportunities arise. Stay alert!' },
  { energy: 68, text: 'Self-care is essential. Nurture yourself.' },
  { energy: 82, text: 'Spiritual growth and deep insights await.' },
];

export default function ForecastScreen() {
  const [selected, setSelected] = useState(new Date().getDay() || 7);
  const today = new Date();

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A12', '#1a1a2e', '#0A0A12']} style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>📅 Weekly Forecast</Text>
            <Text style={styles.subtitle}>Your cosmic calendar</Text>
          </View>

          {/* Week Days */}
          <View style={styles.weekRow}>
            {DAYS.map((day, i) => {
              const dayNum = today.getDate() - (today.getDay() || 7) + i + 1;
              const isSelected = selected === i + 1;
              return (
                <TouchableOpacity key={day} style={[styles.dayBtn, isSelected && styles.dayBtnActive]} onPress={() => setSelected(i + 1)}>
                  <Text style={[styles.dayText, isSelected && styles.dayTextActive]}>{day}</Text>
                  <Text style={styles.dayMood}>{MOODS[i]}</Text>
                  <Text style={[styles.dayNum, isSelected && styles.dayNumActive]}>{dayNum}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Selected Day */}
          <View style={styles.detailCard}>
            <Text style={styles.detailMood}>{MOODS[selected - 1]}</Text>
            <Text style={styles.detailDay}>{DAYS[selected - 1]}</Text>
            <Text style={styles.detailText}>{FORECASTS[selected - 1].text}</Text>
            
            <View style={styles.energySection}>
              <Text style={styles.energyLabel}>Energy Level</Text>
              <View style={styles.energyBar}>
                <View style={[styles.energyFill, { width: `${FORECASTS[selected - 1].energy}%` }]} />
              </View>
              <Text style={styles.energyValue}>{FORECASTS[selected - 1].energy}%</Text>
            </View>
          </View>

          {/* Monthly Theme */}
          <View style={styles.monthCard}>
            <Text style={styles.monthTitle}>🌙 This Month</Text>
            <Text style={styles.monthTheme}>Transformation & Growth</Text>
            <Text style={styles.monthText}>The stars align for major decisions and spiritual breakthroughs. Trust your intuition.</Text>
          </View>

          {/* Key Dates */}
          <View style={styles.datesCard}>
            <Text style={styles.datesTitle}>✨ Key Dates</Text>
            {[
              { icon: 'moon', color: '#A78BFA', event: 'New Moon', date: 'Feb 4' },
              { icon: 'heart', color: '#F472B6', event: 'Venus in Aries', date: 'Feb 14' },
              { icon: 'moon', color: '#FBBF24', event: 'Full Moon', date: 'Feb 20' },
            ].map((item, i) => (
              <View key={i} style={styles.dateItem}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
                <View style={styles.dateInfo}>
                  <Text style={styles.dateEvent}>{item.event}</Text>
                  <Text style={styles.dateWhen}>{item.date}</Text>
                </View>
              </View>
            ))}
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
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
  weekRow: { flexDirection: 'row', marginBottom: 20, gap: 6 },
  dayBtn: { flex: 1, alignItems: 'center', padding: 10, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.05)' },
  dayBtnActive: { backgroundColor: 'rgba(139,92,246,0.25)', borderWidth: 1, borderColor: 'rgba(139,92,246,0.5)' },
  dayText: { fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 },
  dayTextActive: { color: '#A78BFA' },
  dayMood: { fontSize: 18, marginBottom: 4 },
  dayNum: { fontSize: 14, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },
  dayNumActive: { color: '#fff', fontWeight: '700' },
  detailCard: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 20 },
  detailMood: { fontSize: 52, marginBottom: 8 },
  detailDay: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 12 },
  detailText: { fontSize: 15, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 24, marginBottom: 20 },
  energySection: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 12 },
  energyLabel: { fontSize: 12, color: 'rgba(255,255,255,0.5)', width: 80 },
  energyBar: { flex: 1, height: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4 },
  energyFill: { height: '100%', backgroundColor: '#8B5CF6', borderRadius: 4 },
  energyValue: { fontSize: 14, color: '#A78BFA', fontWeight: '600', width: 40 },
  monthCard: { backgroundColor: 'rgba(139,92,246,0.12)', borderRadius: 20, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(139,92,246,0.2)' },
  monthTitle: { fontSize: 15, color: '#A78BFA', marginBottom: 8 },
  monthTheme: { fontSize: 20, fontWeight: '700', color: '#fff', marginBottom: 8 },
  monthText: { fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 22 },
  datesCard: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, padding: 20 },
  datesTitle: { fontSize: 16, fontWeight: '600', color: '#fff', marginBottom: 16 },
  dateItem: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14 },
  dateInfo: { flex: 1 },
  dateEvent: { fontSize: 15, color: '#fff' },
  dateWhen: { fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 2 },
});
