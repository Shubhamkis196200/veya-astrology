// Veya - Premium Theme System with Light/Dark Mode
// Inspired by editorial design with cosmic elements

export type ThemeMode = 'light' | 'dark';

// Base colors that don't change with theme
const BASE_COLORS = {
  // Brand colors
  primary: '#8B5CF6',
  primaryLight: '#A78BFA',
  primaryDark: '#7C3AED',
  primaryMuted: 'rgba(139, 92, 246, 0.15)',
  
  // Celestial colors for astrology
  celestial: {
    sun: '#F59E0B',
    moon: '#8B5CF6',
    venus: '#EC4899',
    mars: '#EF4444',
    mercury: '#3B82F6',
    jupiter: '#F97316',
    saturn: '#6B7280',
    neptune: '#06B6D4',
    uranus: '#10B981',
    pluto: '#7C3AED',
  },
  
  // Zodiac element colors
  elements: {
    fire: '#EF4444',
    earth: '#22C55E',
    air: '#F59E0B',
    water: '#3B82F6',
  },
  
  // Method colors
  methods: {
    vedic: '#7C3AED',
    western: '#F59E0B',
    chinese: '#EF4444',
    numerology: '#3B82F6',
    tarot: '#EC4899',
    mayan: '#22C55E',
  },
  
  // Intent colors
  intents: {
    love: '#EC4899',
    career: '#3B82F6',
    health: '#22C55E',
    finance: '#F59E0B',
    family: '#06B6D4',
    spirituality: '#8B5CF6',
    growth: '#10B981',
    travel: '#F97316',
  },
  
  // Status colors
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  // Transparent
  transparent: 'transparent',
};

// Dark theme colors
const DARK_THEME = {
  // Backgrounds
  background: '#05051a',
  backgroundSecondary: '#0d0d2b',
  backgroundTertiary: '#1a0a2e',
  backgroundCard: 'rgba(255, 255, 255, 0.05)',
  backgroundCardHover: 'rgba(255, 255, 255, 0.08)',
  backgroundElevated: '#0f0f23',
  backgroundInput: 'rgba(255, 255, 255, 0.08)',
  
  // Text
  text: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  textMuted: 'rgba(255, 255, 255, 0.5)',
  textDisabled: 'rgba(255, 255, 255, 0.3)',
  
  // Borders
  border: 'rgba(255, 255, 255, 0.1)',
  borderLight: 'rgba(255, 255, 255, 0.05)',
  borderFocus: 'rgba(139, 92, 246, 0.5)',
  
  // Overlays
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.5)',
  
  // Gradients
  gradientStart: '#05051a',
  gradientMiddle: '#0d0d2b',
  gradientEnd: '#1a0a2e',
};

// Light theme colors
const LIGHT_THEME = {
  // Backgrounds
  background: '#FAFAFA',
  backgroundSecondary: '#F5F5F5',
  backgroundTertiary: '#EFEFEF',
  backgroundCard: '#FFFFFF',
  backgroundCardHover: '#F8F8F8',
  backgroundElevated: '#FFFFFF',
  backgroundInput: 'rgba(0, 0, 0, 0.05)',
  
  // Text
  text: '#1A1A1A',
  textSecondary: '#4A4A4A',
  textMuted: '#8A8A8A',
  textDisabled: '#B0B0B0',
  
  // Borders
  border: 'rgba(0, 0, 0, 0.1)',
  borderLight: 'rgba(0, 0, 0, 0.05)',
  borderFocus: 'rgba(139, 92, 246, 0.5)',
  
  // Overlays
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  
  // Gradients
  gradientStart: '#FAFAFA',
  gradientMiddle: '#F0F0F5',
  gradientEnd: '#E8E8F0',
};

// Spacing scale
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// Border radius
export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 9999,
} as const;

// Typography
export const FONTS = {
  // Display - Large headlines
  display: {
    fontSize: 40,
    fontWeight: '700' as const,
    letterSpacing: -1,
    lineHeight: 48,
  },
  // H1 - Page titles
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    lineHeight: 40,
  },
  // H2 - Section titles
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    letterSpacing: -0.3,
    lineHeight: 32,
  },
  // H3 - Card titles
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    letterSpacing: 0,
    lineHeight: 28,
  },
  // Body Large
  bodyLg: {
    fontSize: 18,
    fontWeight: '400' as const,
    lineHeight: 28,
  },
  // Body
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  // Body Medium
  bodyMd: {
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 24,
  },
  // Body Small
  bodySm: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  // Caption
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  // Label
  label: {
    fontSize: 13,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
  },
  // Overline
  overline: {
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  },
} as const;

// Shadows for dark mode
export const SHADOWS_DARK = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  lg: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  },
};

// Shadows for light mode
export const SHADOWS_LIGHT = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};

// Intent configuration
export const INTENTS = {
  love: {
    key: 'love',
    label: 'Love & Relationships',
    description: 'Navigate matters of the heart',
    emoji: '💕',
    color: BASE_COLORS.intents.love,
  },
  career: {
    key: 'career',
    label: 'Career & Success',
    description: 'Unlock professional growth',
    emoji: '💼',
    color: BASE_COLORS.intents.career,
  },
  health: {
    key: 'health',
    label: 'Health & Wellness',
    description: 'Nurture body and mind',
    emoji: '🌿',
    color: BASE_COLORS.intents.health,
  },
  finance: {
    key: 'finance',
    label: 'Finance & Wealth',
    description: 'Attract abundance',
    emoji: '💰',
    color: BASE_COLORS.intents.finance,
  },
  family: {
    key: 'family',
    label: 'Family & Home',
    description: 'Strengthen bonds',
    emoji: '🏠',
    color: BASE_COLORS.intents.family,
  },
  spirituality: {
    key: 'spirituality',
    label: 'Spirituality',
    description: 'Deepen inner wisdom',
    emoji: '🧘',
    color: BASE_COLORS.intents.spirituality,
  },
  growth: {
    key: 'growth',
    label: 'Personal Growth',
    description: 'Evolve your potential',
    emoji: '🌱',
    color: BASE_COLORS.intents.growth,
  },
  travel: {
    key: 'travel',
    label: 'Travel & Adventure',
    description: 'Explore new horizons',
    emoji: '✈️',
    color: BASE_COLORS.intents.travel,
  },
} as const;

// Method configuration
export const METHODS = {
  western: {
    key: 'western',
    label: 'Western Astrology',
    description: 'Sun signs & planetary influence',
    emoji: '🌟',
    color: BASE_COLORS.methods.western,
  },
  vedic: {
    key: 'vedic',
    label: 'Vedic (Jyotish)',
    description: 'Ancient Indian wisdom',
    emoji: '🕉️',
    color: BASE_COLORS.methods.vedic,
  },
  chinese: {
    key: 'chinese',
    label: 'Chinese Zodiac',
    description: '12-year animal cycle',
    emoji: '🐉',
    color: BASE_COLORS.methods.chinese,
  },
  numerology: {
    key: 'numerology',
    label: 'Numerology',
    description: 'Numbers & destiny',
    emoji: '🔢',
    color: BASE_COLORS.methods.numerology,
  },
  tarot: {
    key: 'tarot',
    label: 'Tarot',
    description: 'Card-based insights',
    emoji: '🃏',
    color: BASE_COLORS.methods.tarot,
  },
  mayan: {
    key: 'mayan',
    label: 'Mayan Astrology',
    description: 'Mesoamerican calendar',
    emoji: '🗿',
    color: BASE_COLORS.methods.mayan,
  },
} as const;

// Zodiac signs
export const ZODIAC_SIGNS = {
  aries: { symbol: '♈', element: 'fire', color: BASE_COLORS.elements.fire },
  taurus: { symbol: '♉', element: 'earth', color: BASE_COLORS.elements.earth },
  gemini: { symbol: '♊', element: 'air', color: BASE_COLORS.elements.air },
  cancer: { symbol: '♋', element: 'water', color: BASE_COLORS.elements.water },
  leo: { symbol: '♌', element: 'fire', color: BASE_COLORS.elements.fire },
  virgo: { symbol: '♍', element: 'earth', color: BASE_COLORS.elements.earth },
  libra: { symbol: '♎', element: 'air', color: BASE_COLORS.elements.air },
  scorpio: { symbol: '♏', element: 'water', color: BASE_COLORS.elements.water },
  sagittarius: { symbol: '♐', element: 'fire', color: BASE_COLORS.elements.fire },
  capricorn: { symbol: '♑', element: 'earth', color: BASE_COLORS.elements.earth },
  aquarius: { symbol: '♒', element: 'air', color: BASE_COLORS.elements.air },
  pisces: { symbol: '♓', element: 'water', color: BASE_COLORS.elements.water },
} as const;

// Get theme colors based on mode
export function getTheme(mode: ThemeMode) {
  const themeColors = mode === 'dark' ? DARK_THEME : LIGHT_THEME;
  const shadows = mode === 'dark' ? SHADOWS_DARK : SHADOWS_LIGHT;
  
  return {
    mode,
    colors: {
      ...BASE_COLORS,
      ...themeColors,
    },
    spacing: SPACING,
    radius: RADIUS,
    fonts: FONTS,
    shadows,
    intents: INTENTS,
    methods: METHODS,
    zodiac: ZODIAC_SIGNS,
  };
}

// Default export dark theme
export const theme = getTheme('dark');

export default theme;
