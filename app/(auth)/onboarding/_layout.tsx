import { Stack } from 'expo-router';
import { useTheme } from '../../../src/providers/ThemeProvider';

export default function OnboardingLayout() {
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: true,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    />
  );
}
