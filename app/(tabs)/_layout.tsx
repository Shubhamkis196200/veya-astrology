import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: '#8B5CF6',
          tabBarInactiveTintColor: 'rgba(255,255,255,0.5)',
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
  container: { flex: 1, backgroundColor: '#0A0A12' },
  tabBar: { backgroundColor: '#0A0A12', borderTopColor: 'rgba(255,255,255,0.1)', borderTopWidth: 1, height: 85, paddingTop: 8, paddingBottom: 25 },
  label: { fontSize: 11, fontWeight: '600' },
});
