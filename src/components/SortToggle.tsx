import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { strings } from '../constants/strings';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export type SortOrder = 'newest' | 'oldest';

interface SortToggleProps {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
}

export function SortToggle({ value, onChange }: SortToggleProps) {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flexDirection: 'row',
          gap: spacing.xs,
          marginBottom: spacing.md,
          alignSelf: 'flex-start',
        },
        chip: {
          paddingHorizontal: spacing.sm + 2,
          paddingVertical: spacing.xs + 2,
          borderRadius: radius.pill,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
        },
        chipActive: {
          backgroundColor: colors.backgroundAlt,
          borderColor: colors.primary,
        },
        text: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
        textActive: { color: colors.primaryDark },
      }),
    [colors],
  );

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => onChange('newest')}
        style={[styles.chip, value === 'newest' && styles.chipActive]}
      >
        <Text style={[styles.text, value === 'newest' && styles.textActive]}>
          {strings.sort.newest}
        </Text>
      </Pressable>
      <Pressable
        onPress={() => onChange('oldest')}
        style={[styles.chip, value === 'oldest' && styles.chipActive]}
      >
        <Text style={[styles.text, value === 'oldest' && styles.textActive]}>
          {strings.sort.oldest}
        </Text>
      </Pressable>
    </View>
  );
}
