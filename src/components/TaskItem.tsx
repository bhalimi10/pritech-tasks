import { useMemo } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { strings } from '../constants/strings';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import type { Task } from '../types/task';
import { formatCreatedDate } from '../utils/date';

interface TaskItemProps {
  task: Task;
  onPress: () => void;
  onToggleStatus: () => void;
  onDelete: () => void;
}

export function TaskItem({ task, onPress, onToggleStatus, onDelete }: TaskItemProps) {
  const { colors, shadows } = useTheme();
  const isCompleted = task.status === 'completed';

  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: colors.surface,
          borderRadius: radius.md,
          marginBottom: spacing.sm,
          borderWidth: 1,
          borderColor: colors.border,
          overflow: 'hidden',
          ...shadows.card,
        },
        cardPressed: { opacity: 0.94, transform: [{ scale: 0.995 }] },
        accent: { height: 4, width: '100%' },
        accentDone: { backgroundColor: colors.success },
        accentPending: { backgroundColor: colors.warning },
        row: {
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: spacing.sm,
          padding: spacing.md,
          paddingTop: spacing.sm + 4,
        },
        checkbox: {
          width: 26,
          height: 26,
          borderRadius: 8,
          borderWidth: 2,
          borderColor: colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 2,
        },
        checkboxCompleted: { backgroundColor: colors.success, borderColor: colors.success },
        checkmark: { color: colors.onPrimary, fontSize: 14, fontWeight: '800' },
        content: { flex: 1 },
        title: {
          fontSize: 16,
          fontWeight: '800',
          color: colors.text,
          marginBottom: spacing.xs,
        },
        titleCompleted: {
          textDecorationLine: 'line-through',
          color: colors.textSecondary,
        },
        description: {
          fontSize: 14,
          color: colors.textSecondary,
          marginBottom: spacing.sm,
          lineHeight: 20,
        },
        metaRow: {
          flexDirection: 'row',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: spacing.sm,
        },
        badge: {
          borderRadius: radius.pill,
          paddingHorizontal: spacing.sm + 2,
          paddingVertical: 3,
        },
        badgeDone: { backgroundColor: colors.successLight },
        badgePending: { backgroundColor: colors.warningLight },
        badgeText: {
          fontSize: 11,
          fontWeight: '800',
          textTransform: 'uppercase',
          letterSpacing: 0.3,
        },
        badgeTextDone: { color: colors.success },
        badgeTextPending: { color: colors.warning },
        date: { fontSize: 12, color: colors.textSecondary, fontWeight: '500' },
        deleteButton: {
          width: 28,
          height: 28,
          borderRadius: radius.pill,
          backgroundColor: colors.dangerLight,
          alignItems: 'center',
          justifyContent: 'center',
        },
        deleteIcon: {
          color: colors.danger,
          fontSize: 20,
          fontWeight: '700',
          lineHeight: 22,
        },
      }),
    [colors, shadows],
  );

  const handleDelete = () => {
    Alert.alert(strings.alerts.deleteTitle, strings.alerts.deleteMessage(task.title), [
      { text: strings.actions.cancel, style: 'cancel' },
      { text: strings.actions.delete, style: 'destructive', onPress: onDelete },
    ]);
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={[styles.accent, isCompleted ? styles.accentDone : styles.accentPending]} />

      <View style={styles.row}>
        <Pressable
          onPress={onToggleStatus}
          style={[styles.checkbox, isCompleted && styles.checkboxCompleted]}
          hitSlop={8}
        >
          {isCompleted ? <Text style={styles.checkmark}>✓</Text> : null}
        </Pressable>

        <View style={styles.content}>
          <Text style={[styles.title, isCompleted && styles.titleCompleted]} numberOfLines={1}>
            {task.title}
          </Text>
          {task.description ? (
            <Text style={styles.description} numberOfLines={2}>
              {task.description}
            </Text>
          ) : null}
          <View style={styles.metaRow}>
            <View style={[styles.badge, isCompleted ? styles.badgeDone : styles.badgePending]}>
              <Text
                style={[
                  styles.badgeText,
                  isCompleted ? styles.badgeTextDone : styles.badgeTextPending,
                ]}
              >
                {isCompleted ? strings.task.statusCompleted : strings.task.statusPending}
              </Text>
            </View>
            <Text style={styles.date}>{formatCreatedDate(task.createdAt)}</Text>
          </View>
        </View>

        <Pressable onPress={handleDelete} style={styles.deleteButton} hitSlop={8}>
          <Text style={styles.deleteIcon}>×</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}
