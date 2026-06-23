import { useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

interface FloatingActionButtonProps {
  label: string;
  onPress: () => void;
}

export function FloatingActionButton({ label, onPress }: FloatingActionButtonProps) {
  const { colors, shadows } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        fab: {
          position: 'absolute',
          right: spacing.md,
          bottom: spacing.lg,
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.xs,
          backgroundColor: colors.primary,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm + 2,
          borderRadius: radius.pill,
          ...shadows.fab,
        },
        pressed: { transform: [{ scale: 0.97 }], opacity: 0.95 },
        icon: {
          color: colors.onPrimary,
          fontSize: 22,
          fontWeight: '700',
          lineHeight: 24,
        },
        label: { color: colors.onPrimary, fontSize: 15, fontWeight: '700' },
      }),
    [colors, shadows],
  );

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.fab, pressed && styles.pressed]}
    >
      <Text style={styles.icon}>+</Text>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}
