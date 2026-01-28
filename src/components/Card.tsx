import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../providers/ThemeProvider';
import { RADIUS, SPACING } from '../constants/theme';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outline' | 'gradient';
  padding?: keyof typeof SPACING | number;
  borderRadius?: keyof typeof RADIUS | number;
  style?: ViewStyle;
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  borderRadius = 'lg',
  style,
}: CardProps) {
  const { theme } = useTheme();
  const { colors, shadows } = theme;

  const paddingValue = typeof padding === 'number' ? padding : SPACING[padding];
  const radiusValue = typeof borderRadius === 'number' ? borderRadius : RADIUS[borderRadius];

  const getCardStyle = (): ViewStyle => {
    const base: ViewStyle = {
      padding: paddingValue,
      borderRadius: radiusValue,
    };

    switch (variant) {
      case 'elevated':
        return {
          ...base,
          backgroundColor: colors.backgroundCard,
          ...shadows.md,
        };
      case 'outline':
        return {
          ...base,
          backgroundColor: colors.backgroundCard,
          borderWidth: 1,
          borderColor: colors.border,
        };
      case 'gradient':
        return {
          ...base,
          overflow: 'hidden',
        };
      default:
        return {
          ...base,
          backgroundColor: colors.backgroundCard,
        };
    }
  };

  if (variant === 'gradient') {
    return (
      <View style={[getCardStyle(), style]}>
        <LinearGradient
          colors={[`${colors.primary}20`, `${colors.primary}05`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.gradientBorder, { borderColor: `${colors.primary}30` }]} />
        {children}
      </View>
    );
  }

  return (
    <View style={[getCardStyle(), style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  gradientBorder: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 1,
    borderRadius: RADIUS.lg,
  },
});

export default Card;
