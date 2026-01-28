import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';
import { SPACING, RADIUS, FONTS } from '../constants/theme';

interface EnergyMeterProps {
  label?: string;
  value: number; // 0-100
  color?: string;
  showValue?: boolean;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function EnergyMeter({
  label = 'Energy Level',
  value,
  color,
  showValue = true,
  showLabel = true,
  size = 'md',
  animated = true,
}: EnergyMeterProps) {
  const { theme } = useTheme();
  const { colors } = theme;
  const animatedWidth = useRef(new Animated.Value(0)).current;

  const barColor = color || colors.primary;

  const heights = {
    sm: 4,
    md: 8,
    lg: 12,
  };

  useEffect(() => {
    if (animated) {
      Animated.timing(animatedWidth, {
        toValue: value,
        duration: 1000,
        useNativeDriver: false,
      }).start();
    } else {
      animatedWidth.setValue(value);
    }
  }, [value, animated]);

  const getEnergyLabel = () => {
    if (value >= 80) return 'Excellent';
    if (value >= 60) return 'Good';
    if (value >= 40) return 'Moderate';
    if (value >= 20) return 'Low';
    return 'Very Low';
  };

  const width = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      {(showLabel || showValue) && (
        <View style={styles.header}>
          {showLabel && (
            <Text style={[styles.label, { color: colors.textMuted }]}>{label}</Text>
          )}
          {showValue && (
            <Text style={[styles.value, { color: barColor }]}>
              {value}% · {getEnergyLabel()}
            </Text>
          )}
        </View>
      )}
      <View style={[styles.track, { height: heights[size], backgroundColor: colors.backgroundInput }]}>
        <Animated.View
          style={[
            styles.fill,
            {
              backgroundColor: barColor,
              width,
              height: heights[size],
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  label: {
    ...FONTS.caption,
  },
  value: {
    ...FONTS.caption,
    fontWeight: '600',
  },
  track: {
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: RADIUS.full,
  },
});

export default EnergyMeter;
