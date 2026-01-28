import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = 'Loading...' }: LoadingScreenProps) {
  return (
    <Animated.View 
      entering={FadeIn.duration(300)} 
      exiting={FadeOut.duration(300)} 
      style={styles.container}
    >
      <LinearGradient 
        colors={['#0A0A12', '#1a1a2e', '#0A0A12']} 
        style={StyleSheet.absoluteFill} 
      />
      <View style={styles.content}>
        <Text style={styles.emoji}>🔮</Text>
        <ActivityIndicator size="large" color="#8B5CF6" style={styles.spinner} />
        <Text style={styles.message}>{message}</Text>
      </View>
    </Animated.View>
  );
}

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
}

export function LoadingOverlay({ visible, message = 'Please wait...' }: LoadingOverlayProps) {
  if (!visible) return null;
  
  return (
    <Animated.View 
      entering={FadeIn.duration(200)} 
      exiting={FadeOut.duration(200)} 
      style={styles.overlay}
    >
      <View style={styles.overlayContent}>
        <ActivityIndicator size="small" color="#8B5CF6" />
        <Text style={styles.overlayText}>{message}</Text>
      </View>
    </Animated.View>
  );
}

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
}

export function Skeleton({ width = '100%', height = 20, borderRadius = 8 }: SkeletonProps) {
  return (
    <Animated.View 
      entering={FadeIn.duration(300)}
      style={[
        styles.skeleton, 
        { width, height, borderRadius }
      ]} 
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A12',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  spinner: {
    marginBottom: 16,
  },
  message: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 16,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  overlayContent: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 24,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  overlayText: {
    color: '#fff',
    fontSize: 15,
  },
  skeleton: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
});

export default LoadingScreen;
