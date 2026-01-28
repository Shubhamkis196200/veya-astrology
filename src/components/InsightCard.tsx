import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../providers/ThemeProvider';
import { SPACING, RADIUS, FONTS } from '../constants/theme';

interface InsightCardProps {
  title: string;
  subtitle?: string;
  emoji?: string;
  content: string;
  color?: string;
  onPress?: () => void;
  footer?: React.ReactNode;
}

export function InsightCard({
  title,
  subtitle,
  emoji,
  content,
  color,
  onPress,
  footer,
}: InsightCardProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const cardColor = color || colors.primary;

  const CardWrapper = onPress ? TouchableOpacity : View;

  return (
    <CardWrapper
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.container}
    >
      <LinearGradient
        colors={[`${cardColor}20`, `${cardColor}08`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.border, { borderColor: `${cardColor}30` }]} />
      
      <View style={styles.header}>
        {emoji && <Text style={styles.emoji}>{emoji}</Text>}
        <View style={styles.titles}>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          {subtitle && (
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>{subtitle}</Text>
          )}
        </View>
      </View>

      <Text style={[styles.content, { color: colors.textSecondary }]}>{content}</Text>

      {footer && <View style={styles.footer}>{footer}</View>}
    </CardWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    overflow: 'hidden',
  },
  border: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 1,
    borderRadius: RADIUS.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  emoji: {
    fontSize: 40,
  },
  titles: {
    flex: 1,
  },
  title: {
    ...FONTS.h3,
    marginBottom: 2,
  },
  subtitle: {
    ...FONTS.caption,
  },
  content: {
    ...FONTS.body,
    lineHeight: 26,
  },
  footer: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
});

export default InsightCard;
