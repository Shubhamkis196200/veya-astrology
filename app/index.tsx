import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withSequence,
  withTiming,
  withDelay,
  Easing,
  FadeIn,
  FadeInDown,
} from 'react-native-reanimated';
import { useEffect, useMemo } from 'react';

const { width, height } = Dimensions.get('window');

// Shooting star component
function ShootingStar({ delay }: { delay: number }) {
  const translateX = useSharedValue(-100);
  const translateY = useSharedValue(-50);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const animate = () => {
      translateX.value = -100;
      translateY.value = -50;
      opacity.value = 0;
      
      opacity.value = withDelay(delay, withSequence(
        withTiming(1, { duration: 200 }),
        withTiming(1, { duration: 600 }),
        withTiming(0, { duration: 200 })
      ));
      
      translateX.value = withDelay(delay, withTiming(width + 100, { duration: 1000, easing: Easing.out(Easing.quad) }));
      translateY.value = withDelay(delay, withTiming(height * 0.3, { duration: 1000, easing: Easing.out(Easing.quad) }));
    };
    
    animate();
    const interval = setInterval(animate, 4000 + delay);
    return () => clearInterval(interval);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: '45deg' },
    ],
  }));

  return (
    <Animated.View style={[styles.shootingStar, animatedStyle]}>
      <LinearGradient 
        colors={['#fff', 'transparent']} 
        style={styles.shootingStarTail}
        start={{x: 1, y: 0.5}}
        end={{x: 0, y: 0.5}}
      />
    </Animated.View>
  );
}

// Twinkling star
function TwinklingStar({ x, y, size, delay }: { x: number; y: number; size: number; delay: number }) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withDelay(delay, withRepeat(
      withSequence(
        withTiming(1, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 })
      ), -1, true
    ));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View 
      style={[
        styles.twinklingStar, 
        { left: x, top: y, width: size, height: size, borderRadius: size / 2 },
        animatedStyle
      ]} 
    />
  );
}

// Background stars
function StarryBackground() {
  const stars = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height * 0.6,
      size: Math.random() * 2.5 + 0.5,
      delay: Math.random() * 3000,
    }));
  }, []);

  return (
    <>
      {stars.map(star => (
        <TwinklingStar key={star.id} {...star} />
      ))}
    </>
  );
}

// Pulsing glow behind logo
function PulsingGlow() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.3, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ), -1, true
    );
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.3, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ), -1, true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return <Animated.View style={[styles.pulsingGlow, animatedStyle]} />;
}

export default function Index() {
  const buttonScale = useSharedValue(1);

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handlePressIn = () => {
    buttonScale.value = withTiming(0.96, { duration: 100 });
  };

  const handlePressOut = () => {
    buttonScale.value = withTiming(1, { duration: 100 });
  };

  return (
    <View style={styles.container}>
      {/* Cosmic gradient background */}
      <LinearGradient 
        colors={['#02020f', '#070720', '#0f0a28', '#070720', '#02020f']} 
        locations={[0, 0.2, 0.5, 0.8, 1]}
        style={StyleSheet.absoluteFill} 
      />
      
      {/* Star field */}
      <StarryBackground />
      
      {/* Shooting stars */}
      <ShootingStar delay={1000} />
      <ShootingStar delay={3500} />
      
      {/* Ambient orbs */}
      <View style={[styles.ambientOrb, { left: -60, top: '15%' }]}>
        <LinearGradient colors={['rgba(139, 92, 246, 0.25)', 'transparent']} style={styles.orbGradient} />
      </View>
      <View style={[styles.ambientOrb, { right: -80, top: '55%' }]}>
        <LinearGradient colors={['rgba(236, 72, 153, 0.15)', 'transparent']} style={styles.orbGradient} />
      </View>
      
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          {/* Logo section */}
          <View style={styles.logoSection}>
            <PulsingGlow />
            <Animated.Text entering={FadeIn.duration(1200)} style={styles.emoji}>
              🔮
            </Animated.Text>
          </View>
          
          {/* Title */}
          <Animated.Text entering={FadeInDown.duration(800).delay(300)} style={styles.title}>
            Veya
          </Animated.Text>
          
          {/* Tagline */}
          <Animated.Text entering={FadeInDown.duration(800).delay(500)} style={styles.subtitle}>
            Your Personal Astrologer
          </Animated.Text>
          
          {/* Decorative line */}
          <Animated.View entering={FadeIn.duration(600).delay(700)} style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerStar}>✦</Text>
            <View style={styles.dividerLine} />
          </Animated.View>
          
          {/* Subtext */}
          <Animated.Text entering={FadeIn.duration(600).delay(800)} style={styles.tagline}>
            Discover your cosmic destiny
          </Animated.Text>
        </View>
        
        {/* Buttons */}
        <Animated.View entering={FadeInDown.duration(800).delay(1000)} style={styles.footer}>
          <Link href="/(auth)/welcome" asChild>
            <TouchableOpacity 
              activeOpacity={0.9}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <Animated.View style={[styles.btn, buttonAnimatedStyle]}>
                <LinearGradient 
                  colors={['#8B5CF6', '#7C3AED', '#6D28D9']} 
                  style={StyleSheet.absoluteFill}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 1}}
                />
                <View style={styles.btnShine} />
                <Text style={styles.btnText}>Get Started</Text>
              </Animated.View>
            </TouchableOpacity>
          </Link>
          
          <Link href="/(tabs)" asChild>
            <TouchableOpacity style={styles.btnSecondary}>
              <Text style={styles.btnSecondaryText}>I already have an account</Text>
            </TouchableOpacity>
          </Link>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#02020f',
  },
  safe: { 
    flex: 1, 
  },
  content: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 24,
  },
  
  // Stars
  twinklingStar: {
    position: 'absolute',
    backgroundColor: '#fff',
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  shootingStar: {
    position: 'absolute',
    width: 80,
    height: 2,
  },
  shootingStarTail: {
    flex: 1,
    borderRadius: 1,
  },
  
  // Orbs
  ambientOrb: {
    position: 'absolute',
    width: 200,
    height: 200,
  },
  orbGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
  },
  
  // Logo
  logoSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  pulsingGlow: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(139, 92, 246, 0.3)',
  },
  emoji: { 
    fontSize: 100,
    textShadowColor: 'rgba(139, 92, 246, 0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 40,
  },
  
  // Typography
  title: { 
    fontSize: 64, 
    fontWeight: '800', 
    color: '#fff', 
    marginBottom: 8,
    letterSpacing: 4,
    textShadowColor: 'rgba(139, 92, 246, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 25,
  },
  subtitle: { 
    fontSize: 18, 
    color: 'rgba(255, 255, 255, 0.75)', 
    letterSpacing: 2,
    fontWeight: '300',
    marginBottom: 24,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dividerLine: {
    width: 40,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  dividerStar: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 12,
    marginHorizontal: 12,
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.4)',
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  
  // Footer
  footer: {
    padding: 24,
    paddingBottom: 32,
  },
  btn: { 
    borderRadius: 24, 
    paddingHorizontal: 48, 
    paddingVertical: 20, 
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  btnShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  btnText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: '700',
    letterSpacing: 1,
  },
  btnSecondary: { 
    padding: 18,
    alignItems: 'center',
  },
  btnSecondaryText: { 
    color: 'rgba(255, 255, 255, 0.45)', 
    fontSize: 15,
    fontWeight: '400',
  },
});
