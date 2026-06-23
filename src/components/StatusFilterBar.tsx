import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { strings } from '../constants/strings';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import type { StatusFilter, Task } from '../types/task';

interface StatusFilterBarProps {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
  tasks: Task[];
}

export function StatusFilterBar({ value, onChange, tasks }: StatusFilterBarProps) {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
        chip: {
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: spacing.xs,
          paddingHorizontal: spacing.sm,
          paddingVertical: spacing.sm + 2,
          borderRadius: radius.pill,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
        },
        chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
        chipText: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
        chipTextActive: { color: colors.onPrimary },
        countBadge: {
          minWidth: 22,
          height: 22,
          borderRadius: radius.pill,
          backgroundColor: colors.backgroundAlt,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 6,
        },
        countBadgeActive: { backgroundColor: 'rgba(255,255,255,0.22)' },
        countText: { fontSize: 11, fontWeight: '800', color: colors.primaryDark },
        countTextActive: { color: colors.onPrimary },
      }),
    [colors],
  );

  const counts = {
    all: tasks.length,
    pending: tasks.filter((task) => task.status === 'pending').length,
    completed: tasks.filter((task) => task.status === 'completed').length,
  };

  const filters: { label: string; value: StatusFilter }[] = [
    { label: strings.filters.all, value: 'all' },
    { label: strings.filters.pending, value: 'pending' },
    { label: strings.filters.completed, value: 'completed' },
  ];

  return (
    <View style={styles.container}>
      {filters.map((filter) => {
        const isActive = value === filter.value;
        const count = counts[filter.value];

        return (
          <Pressable
            key={filter.value}
            onPress={() => onChange(filter.value)}
            style={[styles.chip, isActive && styles.chipActive]}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
              {filter.label}
            </Text>
            <View style={[styles.countBadge, isActive && styles.countBadgeActive]}>
              <Text style={[styles.countText, isActive && styles.countTextActive]}>
                {count}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
