import { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  withSequence,
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
  Easing,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const SIGN_DATA: Record<string, { emoji: string; symbol: string; element: string; color: string }> = {
  Aries: { emoji: '🔥', symbol: '♈', element: 'Fire', color: '#EF4444' },
  Taurus: { emoji: '🌿', symbol: '♉', element: 'Earth', color: '#22C55E' },
  Gemini: { emoji: '💨', symbol: '♊', element: 'Air', color: '#F59E0B' },
  Cancer: { emoji: '🌊', symbol: '♋', element: 'Water', color: '#3B82F6' },
  Leo: { emoji: '🔥', symbol: '♌', element: 'Fire', color: '#F97316' },
  Virgo: { emoji: '🌿', symbol: '♍', element: 'Earth', color: '#84CC16' },
  Libra: { emoji: '💨', symbol: '♎', element: 'Air', color: '#EC4899' },
  Scorpio: { emoji: '🌊', symbol: '♏', element: 'Water', color: '#8B5CF6' },
  Sagittarius: { emoji: '🔥', symbol: '♐', element: 'Fire', color: '#9333EA' },
  Capricorn: { emoji: '🌿', symbol: '♑', element: 'Earth', color: '#6366F1' },
  Aquarius: { emoji: '💨', symbol: '♒', element: 'Air', color: '#06B6D4' },
  Pisces: { emoji: '🌊', symbol: '♓', element: 'Water', color: '#14B8A6' },
};

// Progress indicator component
function ProgressDots({ current, total }: { current: number; total: number }) {
  return (
    <View style={styles.progressContainer}>
      {Array.from({ length: total }, (_, i) => (
        <View 
          key={i} 
          style={[
            styles.progressDot, 
            i === current && styles.progressDotActive,
            i < current && styles.progressDotComplete
          ]} 
        />
      ))}
    </View>
  );
}

// Zodiac sign card component
function SignCard({ sign, selected, onPress, delay }: { sign: string; selected: boolean; onPress: () => void; delay: number }) {
  const data = SIGN_DATA[sign];
  const scale = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.95),
      withSpring(1)
    );
    onPress();
  };

  return (
    <Animated.View entering={FadeInUp.duration(400).delay(delay)}>
      <TouchableOpacity activeOpacity={0.8} onPress={handlePress}>
        <Animated.View style={[styles.signCard, selected && styles.signCardActive, animatedStyle]}>
          {selected && (
            <LinearGradient 
              colors={[`${data.color}30`, `${data.color}10`]} 
              style={StyleSheet.absoluteFill}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
            />
          )}
          <Text style={styles.signSymbol}>{data.symbol}</Text>
          <Text style={[styles.signName, selected && { color: data.color }]}>{sign}</Text>
          <Text style={styles.signElement}>{data.element}</Text>
          {selected && (
            <Animated.View entering={FadeIn.duration(200)} style={[styles.checkmark, { backgroundColor: data.color }]}>
              <Text style={styles.checkmarkText}>✓</Text>
            </Animated.View>
          )}
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function QuizScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [sign, setSign] = useState('');
  const inputRef = useRef<TextInput>(null);
  const buttonScale = useSharedValue(1);

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handleContinue = () => {
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
    setStep(1);
  };

  const saveAndContinue = async () => {
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
    await AsyncStorage.setItem('veya_user', JSON.stringify({ name, sign }));
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      {/* Beautiful gradient background */}
      <LinearGradient 
        colors={['#05051a', '#0d0d2b', '#1a0a2e', '#0d0d2b', '#05051a']} 
        locations={[0, 0.25, 0.5, 0.75, 1]}
        style={StyleSheet.absoluteFill} 
      />
      
      {/* Decorative orbs */}
      <View style={[styles.orb, { left: -100, top: '20%', backgroundColor: 'rgba(139, 92, 246, 0.15)' }]} />
      <View style={[styles.orb, { right: -80, top: '60%', backgroundColor: 'rgba(236, 72, 153, 0.1)' }]} />
      
      <SafeAreaView style={styles.safe}>
        {/* Progress indicator */}
        <Animated.View entering={FadeIn.duration(500)} style={styles.header}>
          <ProgressDots current={step} total={2} />
        </Animated.View>

        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          {step === 0 ? (
            <Animated.View 
              key="step0"
              entering={FadeInDown.duration(600)} 
              exiting={SlideOutLeft.duration(300)}
              style={styles.content}
            >
              <Animated.Text entering={FadeInDown.duration(600).delay(100)} style={styles.stepLabel}>
                Step 1 of 2
              </Animated.Text>
              
              <Animated.View entering={FadeInDown.duration(600).delay(200)} style={styles.iconContainer}>
                <LinearGradient 
                  colors={['rgba(139, 92, 246, 0.3)', 'rgba(139, 92, 246, 0.1)']} 
                  style={styles.iconGlow}
                />
                <Text style={styles.stepEmoji}>👋</Text>
              </Animated.View>
              
              <Animated.Text entering={FadeInDown.duration(600).delay(300)} style={styles.title}>
                What's your name?
              </Animated.Text>
              
              <Animated.Text entering={FadeInDown.duration(600).delay(400)} style={styles.subtitle}>
                Let's personalize your cosmic experience
              </Animated.Text>
              
              <Animated.View entering={FadeInUp.duration(600).delay(500)} style={styles.inputContainer}>
                <LinearGradient 
                  colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']} 
                  style={StyleSheet.absoluteFill}
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                />
                <TextInput
                  ref={inputRef}
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your name"
                  placeholderTextColor="rgba(255,255,255,0.3)"
                  autoFocus
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => name && handleContinue()}
                />
              </Animated.View>
              
              <Animated.View entering={FadeInUp.duration(600).delay(600)} style={styles.buttonContainer}>
                <TouchableOpacity 
                  activeOpacity={0.9}
                  onPress={handleContinue}
                  disabled={!name}
                >
                  <Animated.View style={[styles.btn, !name && styles.btnDisabled, buttonAnimatedStyle]}>
                    <LinearGradient 
                      colors={name ? ['#8B5CF6', '#7C3AED', '#6D28D9'] : ['#333', '#222']} 
                      style={StyleSheet.absoluteFill}
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 1}}
                    />
                    <Text style={styles.btnText}>Continue</Text>
                    <Text style={styles.btnArrow}>→</Text>
                  </Animated.View>
                </TouchableOpacity>
              </Animated.View>
            </Animated.View>
          ) : (
            <Animated.View
              key="step1"
              entering={SlideInRight.duration(400)}
              style={styles.safe}
            >
              <ScrollView 
                contentContainerStyle={styles.signContent}
                showsVerticalScrollIndicator={false}
              >
                <Animated.Text entering={FadeIn.duration(400)} style={styles.stepLabel}>
                  Step 2 of 2
                </Animated.Text>
                
                <Animated.Text entering={FadeInDown.duration(500).delay(100)} style={styles.greetingTitle}>
                  Hi {name}! ✨
                </Animated.Text>
                
                <Animated.Text entering={FadeInDown.duration(500).delay(200)} style={styles.subtitle}>
                  What's your zodiac sign?
                </Animated.Text>
                
                <View style={styles.signGrid}>
                  {SIGNS.map((s, i) => (
                    <SignCard 
                      key={s}
                      sign={s}
                      selected={sign === s}
                      onPress={() => setSign(s)}
                      delay={300 + (i * 50)}
                    />
                  ))}
                </View>
                
                <Animated.View entering={FadeInUp.duration(500).delay(900)} style={styles.bottomButton}>
                  <TouchableOpacity 
                    activeOpacity={0.9}
                    onPress={saveAndContinue}
                    disabled={!sign}
                  >
                    <Animated.View style={[styles.btn, !sign && styles.btnDisabled, buttonAnimatedStyle]}>
                      <LinearGradient 
                        colors={sign ? [SIGN_DATA[sign]?.color || '#8B5CF6', '#7C3AED'] : ['#333', '#222']} 
                        style={StyleSheet.absoluteFill}
                        start={{x: 0, y: 0}}
                        end={{x: 1, y: 1}}
                      />
                      <Text style={styles.btnText}>Start My Journey</Text>
                      <Text style={styles.btnArrow}>✨</Text>
                    </Animated.View>
                  </TouchableOpacity>
                  
                  {sign && (
                    <Animated.Text entering={FadeIn.duration(300)} style={styles.signConfirm}>
                      Ready to explore the cosmos as a {sign}
                    </Animated.Text>
                  )}
                </Animated.View>
              </ScrollView>
            </Animated.View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#05051a',
  },
  safe: { 
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  
  // Header
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  progressDotActive: {
    width: 24,
    backgroundColor: '#8B5CF6',
  },
  progressDotComplete: {
    backgroundColor: '#8B5CF6',
  },
  
  // Orbs
  orb: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  
  // Content
  content: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 24,
  },
  signContent: { 
    padding: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  
  // Step label
  stepLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.4)',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 24,
    textAlign: 'center',
  },
  
  // Icon
  iconContainer: {
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconGlow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  stepEmoji: { 
    fontSize: 64,
  },
  
  // Typography
  title: { 
    fontSize: 32, 
    fontWeight: '700', 
    color: '#fff', 
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  greetingTitle: {
    fontSize: 36,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: { 
    fontSize: 16, 
    color: 'rgba(255, 255, 255, 0.6)', 
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 24,
  },
  
  // Input
  inputContainer: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 24,
  },
  input: { 
    padding: 20,
    fontSize: 18, 
    color: '#fff', 
    textAlign: 'center',
    fontWeight: '500',
  },
  
  // Buttons
  buttonContainer: {
    width: '100%',
  },
  btn: { 
    borderRadius: 20, 
    paddingVertical: 18,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center', 
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  btnDisabled: { 
    opacity: 0.5,
    shadowOpacity: 0,
  },
  btnText: { 
    fontSize: 17, 
    fontWeight: '600', 
    color: '#fff',
    letterSpacing: 0.5,
  },
  btnArrow: {
    fontSize: 18,
    color: '#fff',
    marginLeft: 10,
  },
  bottomButton: {
    marginTop: 24,
  },
  
  // Sign grid
  signGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 12, 
    justifyContent: 'center',
  },
  signCard: { 
    width: (width - 72) / 3,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20, 
    padding: 16, 
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  signCardActive: {
    borderColor: 'rgba(139, 92, 246, 0.5)',
  },
  signSymbol: {
    fontSize: 32,
    marginBottom: 6,
  },
  signName: { 
    fontSize: 13, 
    color: '#fff',
    fontWeight: '600',
    marginBottom: 2,
  },
  signElement: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.4)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  signConfirm: {
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
    marginTop: 16,
    fontStyle: 'italic',
  },
});
