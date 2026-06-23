import { useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle() {
  const { colors, isDark, toggleTheme } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        button: {
          width: 44,
          height: 44,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: radius.pill,
          alignItems: 'center',
          justifyContent: 'center',
        },
        icon: {
          fontSize: 20,
          color: colors.primary,
        },
        pressed: {
          opacity: 0.85,
          transform: [{ scale: 0.96 }],
        },
      }),
    [colors],
  );

  return (
    <Pressable
      onPress={toggleTheme}
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.icon}>{isDark ? '☀' : '☽'}</Text>
    </Pressable>
  );
}
