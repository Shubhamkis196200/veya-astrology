import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat, 
  withSequence,
  withDelay,
  Easing,
  FadeIn,
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { useEffect, useMemo } from 'react';
import { useTheme } from '../../src/providers/ThemeProvider';

const { width, height } = Dimensions.get('window');

// Animated star component
function Star({ delay, x, y, size, duration }: { delay: number; x: number; y: number; size: number; duration: number }) {
  const opacity = useSharedValue(0.2);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    opacity.value = withDelay(delay, withRepeat(
      withSequence(
        withTiming(1, { duration: duration / 2, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.2, { duration: duration / 2, easing: Easing.inOut(Easing.ease) })
      ), -1, true
    ));
    scale.value = withDelay(delay, withRepeat(
      withSequence(
        withTiming(1.2, { duration: duration / 2, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.8, { duration: duration / 2, easing: Easing.inOut(Easing.ease) })
      ), -1, true
    ));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.star, { left: x, top: y, width: size, height: size }, animatedStyle]}>
      <View style={[styles.starInner, { width: size, height: size, borderRadius: size / 2 }]} />
    </Animated.View>
  );
}

// Floating orb component
function FloatingOrb({ color, size, x, y, delay }: { color: string; size: number; x: number; y: number; delay: number }) {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(0.6, { duration: 1500 }));
    translateY.value = withDelay(delay, withRepeat(
      withSequence(
        withTiming(-20, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        withTiming(20, { duration: 3000, easing: Easing.inOut(Easing.ease) })
      ), -1, true
    ));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.orb, { left: x, top: y }, animatedStyle]}>
      <LinearGradient
        colors={[color, 'transparent']}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    </Animated.View>
  );
}

// Generate random stars
function StarField({ isDark }: { isDark: boolean }) {
  const stars = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height * 0.7,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 2000,
      duration: Math.random() * 2000 + 2000,
    }));
  }, []);

  if (!isDark) return null;

  return (
    <>
      {stars.map(star => (
        <Star key={star.id} {...star} />
      ))}
    </>
  );
}

export default function WelcomeScreen() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const { colors } = theme;
  const buttonScale = useSharedValue(1);

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handlePress = () => {
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
    router.push('/(auth)/onboarding');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Gradient background */}
      {isDark ? (
        <LinearGradient 
          colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd, colors.gradientMiddle, colors.gradientStart]} 
          locations={[0, 0.3, 0.5, 0.7, 1]}
          style={StyleSheet.absoluteFill} 
        />
      ) : (
        <LinearGradient 
          colors={[colors.gradientStart, colors.gradientEnd]} 
          style={StyleSheet.absoluteFill} 
        />
      )}
      
      {/* Animated star field - only in dark mode */}
      <StarField isDark={isDark} />
      
      {/* Floating orbs - only in dark mode */}
      {isDark && (
        <>
          <FloatingOrb color="rgba(139, 92, 246, 0.3)" size={200} x={-50} y={height * 0.1} delay={0} />
          <FloatingOrb color="rgba(236, 72, 153, 0.2)" size={150} x={width - 80} y={height * 0.3} delay={500} />
          <FloatingOrb color="rgba(59, 130, 246, 0.2)" size={180} x={width * 0.3} y={height * 0.6} delay={1000} />
        </>
      )}
      
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          {/* Logo with glow effect */}
          <Animated.View entering={FadeIn.duration(1000).delay(200)} style={styles.logoContainer}>
            {isDark && <View style={styles.logoGlow} />}
            <Text style={styles.logoEmoji}>🔮</Text>
          </Animated.View>
          
          {/* Title with elegant typography */}
          <Animated.Text entering={FadeInDown.duration(800).delay(400)} style={[styles.title, { color: colors.text }]}>
            Veya
          </Animated.Text>
          
          <Animated.Text entering={FadeInDown.duration(800).delay(600)} style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your Personal Astrologer
          </Animated.Text>
          
          {/* Feature cards */}
          <Animated.View entering={FadeInUp.duration(800).delay(800)} style={styles.features}>
            {[
              { emoji: '✨', text: 'Daily Cosmic Insights', color: colors.primary },
              { emoji: '🤖', text: 'AI-Powered Readings', color: '#EC4899' },
              { emoji: '🌙', text: 'Personalized Charts', color: '#3B82F6' },
            ].map((feature, i) => (
              <View key={i} style={[styles.featureCard, { backgroundColor: colors.backgroundCard, borderColor: colors.border }]}>
                <LinearGradient 
                  colors={[`${feature.color}20`, `${feature.color}05`]} 
                  style={StyleSheet.absoluteFill}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 1}}
                />
                <Text style={styles.featureEmoji}>{feature.emoji}</Text>
                <Text style={[styles.featureText, { color: colors.textSecondary }]}>{feature.text}</Text>
              </View>
            ))}
          </Animated.View>
        </View>

        {/* CTA Button */}
        <Animated.View entering={FadeInUp.duration(800).delay(1000)} style={styles.footer}>
          <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
            <Animated.View style={[styles.btn, buttonAnimatedStyle]}>
              <LinearGradient 
                colors={[colors.primary, colors.primaryDark]} 
                style={StyleSheet.absoluteFill} 
                start={{x: 0, y: 0}} 
                end={{x: 1, y: 1}} 
              />
              <View style={styles.btnGlow} />
              <Text style={styles.btnText}>Begin Your Cosmic Journey</Text>
              <Text style={styles.btnArrow}>→</Text>
            </Animated.View>
          </TouchableOpacity>
          
          <Text style={[styles.disclaimer, { color: colors.textMuted }]}>
            Discover what the stars have written for you
          </Text>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  star: { position: 'absolute' },
  starInner: { backgroundColor: '#fff', shadowColor: '#fff', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 4 },
  orb: { position: 'absolute' },
  logoContainer: { marginBottom: 24, alignItems: 'center', justifyContent: 'center' },
  logoGlow: { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(139, 92, 246, 0.3)', shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 40 },
  logoEmoji: { fontSize: 100, textShadowColor: 'rgba(139, 92, 246, 0.5)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 30 },
  title: { fontSize: 56, fontWeight: '800', marginBottom: 8, letterSpacing: 2, textShadowColor: 'rgba(139, 92, 246, 0.5)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 20 },
  subtitle: { fontSize: 18, marginBottom: 48, letterSpacing: 1, fontWeight: '300' },
  features: { flexDirection: 'row', gap: 12, paddingHorizontal: 8 },
  featureCard: { flex: 1, padding: 16, borderRadius: 16, alignItems: 'center', borderWidth: 1, overflow: 'hidden' },
  featureEmoji: { fontSize: 28, marginBottom: 8 },
  featureText: { fontSize: 12, textAlign: 'center', fontWeight: '500' },
  footer: { padding: 24, paddingBottom: 32 },
  btn: { borderRadius: 20, paddingVertical: 20, paddingHorizontal: 32, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 },
  btnGlow: { position: 'absolute', top: 0, left: 0, right: 0, height: '50%', backgroundColor: 'rgba(255, 255, 255, 0.1)' },
  btnText: { fontSize: 18, fontWeight: '700', color: '#fff', letterSpacing: 0.5 },
  btnArrow: { fontSize: 20, color: '#fff', marginLeft: 12, fontWeight: '300' },
  disclaimer: { textAlign: 'center', fontSize: 13, marginTop: 16, fontWeight: '300' },
});
