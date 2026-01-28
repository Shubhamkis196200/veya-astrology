import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/providers/ThemeProvider';

export default function TabLayout() {
  const { theme, isDark } = useTheme();
  const { colors } = theme;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: [
            styles.tabBar,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
            },
          ],
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabelStyle: styles.label,
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Today', tabBarIcon: ({ color }) => <Ionicons name="sunny" size={24} color={color} /> }} />
        <Tabs.Screen name="forecast" options={{ title: 'Forecast', tabBarIcon: ({ color }) => <Ionicons name="calendar" size={24} color={color} /> }} />
        <Tabs.Screen name="chat" options={{ title: 'Ask', tabBarIcon: ({ color }) => <Ionicons name="chatbubble" size={24} color={color} /> }} />
        <Tabs.Screen name="shop" options={{ title: 'Gems', tabBarIcon: ({ color }) => <Ionicons name="diamond" size={24} color={color} /> }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} /> }} />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabBar: { borderTopWidth: 1, height: 85, paddingTop: 8, paddingBottom: 25 },
  label: { fontSize: 11, fontWeight: '600' },
});
