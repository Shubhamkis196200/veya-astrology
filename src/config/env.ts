// Environment configuration
// Uses Expo's built-in env variable support (EXPO_PUBLIC_ prefix)

export const config = {
  supabase: {
    url: process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://ennlryjggdoljgbqhttb.supabase.co',
    anonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
  },
  api: {
    aiChat: process.env.EXPO_PUBLIC_AI_CHAT_URL || 'https://ennlryjggdoljgbqhttb.supabase.co/functions/v1/ai-chat',
  },
};

// Validate required config
export function validateConfig() {
  const missing: string[] = [];
  
  if (!config.supabase.url) missing.push('EXPO_PUBLIC_SUPABASE_URL');
  if (!config.supabase.anonKey) missing.push('EXPO_PUBLIC_SUPABASE_ANON_KEY');
  
  if (missing.length > 0) {
    console.warn(`Missing environment variables: ${missing.join(', ')}`);
  }
  
  return missing.length === 0;
}
