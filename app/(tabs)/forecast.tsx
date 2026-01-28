import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/providers/ThemeProvider';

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
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const today = new Date();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && (
        <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />
      )}
      
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>📅 Weekly Forecast</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Your cosmic calendar</Text>
          </View>

          {/* Week Days */}
          <View style={styles.weekRow}>
            {DAYS.map((day, i) => {
              const dayNum = today.getDate() - (today.getDay() || 7) + i + 1;
              const isSelected = selected === i + 1;
              return (
                <TouchableOpacity 
                  key={day} 
                  style={[
                    styles.dayBtn, 
                    { backgroundColor: colors.backgroundCard },
                    isSelected && { backgroundColor: colors.primaryMuted, borderWidth: 1, borderColor: `${colors.primary}60` }
                  ]} 
                  onPress={() => setSelected(i + 1)}
                >
                  <Text style={[styles.dayText, { color: colors.textMuted }, isSelected && { color: colors.primaryLight }]}>{day}</Text>
                  <Text style={styles.dayMood}>{MOODS[i]}</Text>
                  <Text style={[styles.dayNum, { color: colors.textSecondary }, isSelected && { color: colors.text, fontWeight: '700' }]}>{dayNum}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Selected Day */}
          <View style={[styles.detailCard, { backgroundColor: colors.backgroundCard }]}>
            <Text style={styles.detailMood}>{MOODS[selected - 1]}</Text>
            <Text style={[styles.detailDay, { color: colors.text }]}>{DAYS[selected - 1]}</Text>
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>{FORECASTS[selected - 1].text}</Text>
            
            <View style={styles.energySection}>
              <Text style={[styles.energyLabel, { color: colors.textMuted }]}>Energy Level</Text>
              <View style={[styles.energyBar, { backgroundColor: colors.backgroundInput }]}>
                <View style={[styles.energyFill, { width: `${FORECASTS[selected - 1].energy}%`, backgroundColor: colors.primary }]} />
              </View>
              <Text style={[styles.energyValue, { color: colors.primaryLight }]}>{FORECASTS[selected - 1].energy}%</Text>
            </View>
          </View>

          {/* Monthly Theme */}
          <View style={[styles.monthCard, { backgroundColor: `${colors.primary}15`, borderColor: `${colors.primary}25` }]}>
            <Text style={[styles.monthTitle, { color: colors.primaryLight }]}>🌙 This Month</Text>
            <Text style={[styles.monthTheme, { color: colors.text }]}>Transformation & Growth</Text>
            <Text style={[styles.monthText, { color: colors.textSecondary }]}>The stars align for major decisions and spiritual breakthroughs. Trust your intuition.</Text>
          </View>

          {/* Key Dates */}
          <View style={[styles.datesCard, { backgroundColor: colors.backgroundCard }]}>
            <Text style={[styles.datesTitle, { color: colors.text }]}>✨ Key Dates</Text>
            {[
              { icon: 'moon', color: colors.primaryLight, event: 'New Moon', date: 'Feb 4' },
              { icon: 'heart', color: '#F472B6', event: 'Venus in Aries', date: 'Feb 14' },
              { icon: 'moon', color: colors.warning, event: 'Full Moon', date: 'Feb 20' },
            ].map((item, i) => (
              <View key={i} style={styles.dateItem}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
                <View style={styles.dateInfo}>
                  <Text style={[styles.dateEvent, { color: colors.text }]}>{item.event}</Text>
                  <Text style={[styles.dateWhen, { color: colors.textMuted }]}>{item.date}</Text>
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
  container: { flex: 1 },
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 100 },
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontSize: 14, marginTop: 4 },
  weekRow: { flexDirection: 'row', marginBottom: 20, gap: 6 },
  dayBtn: { flex: 1, alignItems: 'center', padding: 10, borderRadius: 14 },
  dayText: { fontSize: 11, marginBottom: 4 },
  dayMood: { fontSize: 18, marginBottom: 4 },
  dayNum: { fontSize: 14, fontWeight: '500' },
  detailCard: { borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 20 },
  detailMood: { fontSize: 52, marginBottom: 8 },
  detailDay: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  detailText: { fontSize: 15, textAlign: 'center', lineHeight: 24, marginBottom: 20 },
  energySection: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 12 },
  energyLabel: { fontSize: 12, width: 80 },
  energyBar: { flex: 1, height: 8, borderRadius: 4 },
  energyFill: { height: '100%', borderRadius: 4 },
  energyValue: { fontSize: 14, fontWeight: '600', width: 40 },
  monthCard: { borderRadius: 20, padding: 20, marginBottom: 20, borderWidth: 1 },
  monthTitle: { fontSize: 15, marginBottom: 8 },
  monthTheme: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  monthText: { fontSize: 14, lineHeight: 22 },
  datesCard: { borderRadius: 20, padding: 20 },
  datesTitle: { fontSize: 16, fontWeight: '600', marginBottom: 16 },
  dateItem: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14 },
  dateInfo: { flex: 1 },
  dateEvent: { fontSize: 15 },
  dateWhen: { fontSize: 13, marginTop: 2 },
});
