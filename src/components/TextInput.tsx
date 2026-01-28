import React from 'react';
import { View, Text, StyleSheet, TextInput as RNTextInput, TextInputProps as RNTextInputProps } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';
import { SPACING, RADIUS, FONTS } from '../constants/theme';

interface TextInputProps extends RNTextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function TextInput({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  style,
  ...props
}: TextInputProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const hasError = !!error;

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      )}
      
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.backgroundInput,
            borderColor: hasError ? colors.error : colors.border,
          },
        ]}
      >
        {leftIcon && <View style={styles.icon}>{leftIcon}</View>}
        
        <RNTextInput
          style={[
            styles.input,
            { color: colors.text },
            leftIcon && { paddingLeft: 0 },
            rightIcon && { paddingRight: 0 },
            style,
          ]}
          placeholderTextColor={colors.textMuted}
          {...props}
        />
        
        {rightIcon && <View style={styles.icon}>{rightIcon}</View>}
      </View>

      {(error || hint) && (
        <Text
          style={[
            styles.helper,
            { color: hasError ? colors.error : colors.textMuted },
          ]}
        >
          {error || hint}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    ...FONTS.label,
    marginBottom: SPACING.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    padding: SPACING.md,
    ...FONTS.body,
  },
  icon: {
    paddingHorizontal: SPACING.md,
  },
  helper: {
    ...FONTS.caption,
    marginTop: SPACING.xs,
  },
});

export default TextInput;
