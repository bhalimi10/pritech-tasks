import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { strings } from '../constants/strings';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import type { Task } from '../types/task';

interface TaskStatsCardProps {
  tasks: Task[];
}

export function TaskStatsCard({ tasks }: TaskStatsCardProps) {
  const { colors, shadows } = useTheme();
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === 'completed').length;
  const pending = total - completed;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: colors.surface,
          borderRadius: radius.lg,
          padding: spacing.md,
          marginBottom: spacing.md,
          borderWidth: 1,
          borderColor: colors.border,
          ...shadows.card,
        },
        headerRow: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: spacing.sm,
        },
        title: { fontSize: 18, fontWeight: '800', color: colors.text },
        subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
        progressBadge: {
          backgroundColor: colors.primaryLight,
          borderRadius: radius.pill,
          paddingHorizontal: spacing.sm + 2,
          paddingVertical: spacing.xs,
        },
        progressValue: { color: colors.primaryDark, fontWeight: '800', fontSize: 14 },
        progressTrack: {
          height: 8,
          backgroundColor: colors.backgroundAlt,
          borderRadius: radius.pill,
          overflow: 'hidden',
          marginBottom: spacing.md,
        },
        progressFill: {
          height: '100%',
          backgroundColor: colors.primary,
          borderRadius: radius.pill,
        },
        statsRow: { flexDirection: 'row', gap: spacing.sm },
        statPill: {
          flex: 1,
          borderRadius: radius.md,
          paddingVertical: spacing.sm,
          alignItems: 'center',
        },
        statValue: { fontSize: 20, fontWeight: '800' },
        statLabel: {
          fontSize: 12,
          color: colors.textSecondary,
          fontWeight: '600',
          marginTop: 2,
        },
      }),
    [colors, shadows],
  );

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{strings.stats.title}</Text>
          <Text style={styles.subtitle}>{strings.stats.subtitle(total, progress)}</Text>
        </View>
        <View style={styles.progressBadge}>
          <Text style={styles.progressValue}>{progress}%</Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <View style={styles.statsRow}>
        <StatPill
          label={strings.stats.total}
          value={total}
          bg={colors.primaryLight}
          text={colors.primaryDark}
          styles={styles}
        />
        <StatPill
          label={strings.stats.pending}
          value={pending}
          bg={colors.warningLight}
          text={colors.warning}
          styles={styles}
        />
        <StatPill
          label={strings.stats.done}
          value={completed}
          bg={colors.successLight}
          text={colors.success}
          styles={styles}
        />
      </View>
    </View>
  );
}

function StatPill({
  label,
  value,
  bg,
  text,
  styles,
}: {
  label: string;
  value: number;
  bg: string;
  text: string;
  styles: ReturnType<typeof StyleSheet.create>;
}) {
  return (
    <View style={[styles.statPill, { backgroundColor: bg }]}>
      <Text style={[styles.statValue, { color: text }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}
