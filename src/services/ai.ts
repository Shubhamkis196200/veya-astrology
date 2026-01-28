import { config } from '../config/env';

interface UserData {
  name: string;
  sunSign: string;
  birthDate?: string;
  reasons?: string[];
  methodologies?: string[];
}

interface ReadingResponse {
  reading: string;
  energy: number;
  luckyNumber: number;
  luckyColor: string;
}

interface ForecastResponse {
  daily: string;
  weekly: string;
  energy: number;
}

// Generate daily reading from AI
export async function getDailyReading(userData: UserData): Promise<ReadingResponse> {
  try {
    const res = await fetch(config.api.aiChat, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.supabase.anonKey}`,
      },
      body: JSON.stringify({
        message: `Generate a brief daily horoscope reading for ${userData.name}, a ${userData.sunSign}. Include: 1) A personalized cosmic message (2-3 sentences), 2) Energy level (1-100), 3) Lucky number (1-99), 4) Lucky color. Format as JSON: {"reading": "...", "energy": 75, "luckyNumber": 7, "luckyColor": "purple"}`,
        userData,
        format: 'json',
      }),
    });
    
    const data = await res.json();
    
    // Try to parse JSON from response
    try {
      const parsed = JSON.parse(data.response);
      return {
        reading: parsed.reading || data.response,
        energy: parsed.energy || Math.floor(Math.random() * 30) + 65,
        luckyNumber: parsed.luckyNumber || Math.floor(Math.random() * 99) + 1,
        luckyColor: parsed.luckyColor || 'purple',
      };
    } catch {
      return {
        reading: data.response || 'The cosmos aligns in your favor today.',
        energy: Math.floor(Math.random() * 30) + 65,
        luckyNumber: Math.floor(Math.random() * 99) + 1,
        luckyColor: 'purple',
      };
    }
  } catch (error) {
    console.error('Error fetching daily reading:', error);
    return {
      reading: 'The stars are aligning for you today. Trust your intuition.',
      energy: 75,
      luckyNumber: 7,
      luckyColor: 'purple',
    };
  }
}

// Generate weekly forecast
export async function getWeeklyForecast(userData: UserData, dayOfWeek: string): Promise<ForecastResponse> {
  try {
    const res = await fetch(config.api.aiChat, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.supabase.anonKey}`,
      },
      body: JSON.stringify({
        message: `Generate a ${dayOfWeek} forecast for ${userData.name}, a ${userData.sunSign}. Give a brief daily insight (1-2 sentences) and weekly theme. Include energy level 1-100. Format: {"daily": "...", "weekly": "...", "energy": 80}`,
        userData,
        format: 'json',
      }),
    });
    
    const data = await res.json();
    
    try {
      const parsed = JSON.parse(data.response);
      return {
        daily: parsed.daily || data.response,
        weekly: parsed.weekly || 'A week of transformation awaits.',
        energy: parsed.energy || 75,
      };
    } catch {
      return {
        daily: data.response || 'Focus on what matters most today.',
        weekly: 'Trust the cosmic flow this week.',
        energy: 75,
      };
    }
  } catch (error) {
    console.error('Error fetching forecast:', error);
    return {
      daily: 'Great energy for new beginnings.',
      weekly: 'The universe supports your goals this week.',
      energy: 75,
    };
  }
}

// Chat with AI
export async function chatWithAI(message: string, userData: UserData): Promise<string> {
  try {
    const res = await fetch(config.api.aiChat, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.supabase.anonKey}`,
      },
      body: JSON.stringify({ message, userData }),
    });
    
    const data = await res.json();
    return data.response || 'The stars are quiet right now. Please try again.';
  } catch (error) {
    console.error('Error chatting with AI:', error);
    return 'Unable to connect to the cosmos. Please try again.';
  }
}
