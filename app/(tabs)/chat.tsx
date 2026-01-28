import { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from '../../src/config/env';
import { useTheme } from '../../src/providers/ThemeProvider';

interface Message { id: string; role: 'user' | 'ai'; text: string; }

const PROMPTS = ["What does today hold?", "Love insights", "Career guidance"];

export default function ChatScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    AsyncStorage.getItem('veya_user').then(d => d && setUser(JSON.parse(d)));
  }, []);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(config.api.aiChat, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json', 
          'Authorization': `Bearer ${config.supabase.anonKey}` 
        },
        body: JSON.stringify({ 
          message: text, 
          userData: { name: user?.name || 'Friend', sunSign: user?.sign || 'Aries' } 
        }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { 
        id: (Date.now()+1).toString(), 
        role: 'ai', 
        text: data.response || 'The stars are quiet...' 
      }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        id: (Date.now()+1).toString(), 
        role: 'ai', 
        text: 'Unable to connect. Try again.' 
      }]);
    }
    setLoading(false);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && (
        <LinearGradient colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} style={StyleSheet.absoluteFill} />
      )}
      
      <SafeAreaView style={styles.safe} edges={['top']}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <Text style={styles.headerIcon}>🔮</Text>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Ask Veya</Text>
            <Text style={[styles.headerSub, { color: colors.textMuted }]}>Your cosmic guide</Text>
          </View>
        </View>

        {/* Messages */}
        <ScrollView ref={scrollRef} style={styles.messages} contentContainerStyle={styles.msgContent} keyboardShouldPersistTaps="handled">
          {messages.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>✨</Text>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>Ask the cosmos</Text>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>What would you like to know?</Text>
              <View style={styles.prompts}>
                {PROMPTS.map((p, i) => (
                  <TouchableOpacity key={i} style={[styles.promptBtn, { backgroundColor: colors.primaryMuted, borderColor: `${colors.primary}40` }]} onPress={() => send(p)}>
                    <Text style={[styles.promptText, { color: colors.primaryLight }]}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : (
            messages.map(msg => (
              <View key={msg.id} style={[styles.bubble, msg.role === 'user' ? [styles.userBubble, { backgroundColor: colors.primary }] : [styles.aiBubble, { backgroundColor: colors.backgroundCard }]]}>
                <Text style={[styles.bubbleText, { color: msg.role === 'user' ? '#fff' : colors.text }]}>{msg.text}</Text>
              </View>
            ))
          )}
          {loading && (
            <View style={styles.loadingRow}>
              <ActivityIndicator size="small" color={colors.primary} />
              <Text style={[styles.loadingText, { color: colors.textMuted }]}>Consulting the stars...</Text>
            </View>
          )}
        </ScrollView>

        {/* Input */}
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={[styles.inputRow, { borderTopColor: colors.border, backgroundColor: isDark ? `${colors.background}F5` : colors.background }]}>
            <TextInput 
              style={[styles.input, { backgroundColor: colors.backgroundInput, color: colors.text }]} 
              value={input} 
              onChangeText={setInput} 
              placeholder="Ask anything..." 
              placeholderTextColor={colors.textMuted} 
              multiline 
            />
            <TouchableOpacity 
              style={[styles.sendBtn, { backgroundColor: colors.primary }, (!input.trim() || loading) && styles.sendBtnDisabled]} 
              onPress={() => send(input)} 
              disabled={!input.trim() || loading}
            >
              <Ionicons name="send" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12, borderBottomWidth: 1 },
  headerIcon: { fontSize: 32 },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  headerSub: { fontSize: 13 },
  messages: { flex: 1 },
  msgContent: { padding: 16, paddingBottom: 100 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  emptyText: { fontSize: 15, marginBottom: 32 },
  prompts: { width: '100%', gap: 12 },
  promptBtn: { borderRadius: 14, padding: 16, borderWidth: 1 },
  promptText: { fontSize: 15, textAlign: 'center' },
  bubble: { maxWidth: '82%', borderRadius: 18, padding: 14, marginBottom: 12 },
  userBubble: { alignSelf: 'flex-end' },
  aiBubble: { alignSelf: 'flex-start' },
  bubbleText: { fontSize: 15, lineHeight: 23 },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
  loadingText: { fontSize: 14 },
  inputRow: { flexDirection: 'row', padding: 12, gap: 10, borderTopWidth: 1 },
  input: { flex: 1, borderRadius: 24, paddingHorizontal: 18, paddingVertical: 14, fontSize: 16, maxHeight: 100 },
  sendBtn: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  sendBtnDisabled: { opacity: 0.5 },
});
