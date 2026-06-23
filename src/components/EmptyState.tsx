import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

interface EmptyStateProps {
  title: string;
  message: string;
}

export function EmptyState({ title, message }: EmptyStateProps) {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.xl,
        },
        iconCircle: {
          width: 76,
          height: 76,
          borderRadius: radius.pill,
          backgroundColor: colors.primaryLight,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: spacing.md,
          borderWidth: 1,
          borderColor: colors.backgroundAlt,
        },
        icon: { fontSize: 28, color: colors.primary, fontWeight: '700' },
        title: {
          fontSize: 20,
          fontWeight: '800',
          color: colors.text,
          marginBottom: spacing.sm,
          textAlign: 'center',
        },
        message: {
          fontSize: 15,
          color: colors.textSecondary,
          textAlign: 'center',
          lineHeight: 22,
        },
      }),
    [colors],
  );

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>✦</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}
