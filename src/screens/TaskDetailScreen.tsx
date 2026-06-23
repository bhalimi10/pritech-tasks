import { useMemo } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { strings } from '../constants/strings';
import { radius, spacing } from '../constants/theme';
import { useTasks } from '../context/TasksContext';
import { useTheme } from '../context/ThemeContext';
import type { RootStackParamList } from '../navigation/types';
import { formatCreatedDate } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetail'>;

export function TaskDetailScreen({ route, navigation }: Props) {
  const { taskId } = route.params;
  const { getTaskById, toggleTaskStatus, deleteTask } = useTasks();
  const { colors, shadows } = useTheme();
  const task = getTaskById(taskId);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        centered: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          padding: spacing.lg,
        },
        content: { padding: spacing.md, gap: spacing.sm },
        heroCard: {
          borderRadius: radius.lg,
          padding: spacing.lg,
          marginBottom: spacing.xs,
          ...shadows.card,
        },
        heroDone: {
          backgroundColor: colors.successLight,
          borderWidth: 1,
          borderColor: colors.statusDoneBorder,
        },
        heroPending: {
          backgroundColor: colors.warningLight,
          borderWidth: 1,
          borderColor: colors.statusPendingBorder,
        },
        heroLabel: {
          fontSize: 12,
          fontWeight: '800',
          textTransform: 'uppercase',
          letterSpacing: 0.6,
          color: colors.textSecondary,
          marginBottom: spacing.sm,
        },
        heroTitle: {
          fontSize: 26,
          fontWeight: '900',
          color: colors.text,
          lineHeight: 32,
        },
        titleCompleted: {
          textDecorationLine: 'line-through',
          color: colors.textSecondary,
        },
        card: {
          backgroundColor: colors.surface,
          borderRadius: radius.md,
          padding: spacing.md,
          borderWidth: 1,
          borderColor: colors.border,
          ...shadows.card,
        },
        label: {
          fontSize: 12,
          fontWeight: '800',
          color: colors.textSecondary,
          textTransform: 'uppercase',
          letterSpacing: 0.4,
          marginBottom: spacing.sm,
        },
        body: { fontSize: 16, color: colors.text, lineHeight: 24 },
        footer: {
          padding: spacing.md,
          gap: spacing.sm,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
        },
        primaryButton: {
          backgroundColor: colors.primary,
          borderRadius: radius.md,
          paddingVertical: spacing.md,
          alignItems: 'center',
        },
        secondaryButton: {
          backgroundColor: colors.primaryLight,
          borderRadius: radius.md,
          paddingVertical: spacing.md,
          alignItems: 'center',
          borderWidth: 1,
          borderColor: colors.border,
        },
        primaryButtonText: {
          color: colors.onPrimary,
          fontSize: 16,
          fontWeight: '800',
        },
        secondaryButtonText: {
          color: colors.primary,
          fontSize: 16,
          fontWeight: '800',
        },
        dangerButton: {
          backgroundColor: colors.dangerLight,
          borderRadius: radius.md,
          paddingVertical: spacing.md,
          alignItems: 'center',
        },
        dangerButtonText: { color: colors.danger, fontSize: 16, fontWeight: '800' },
        pressed: { opacity: 0.9 },
        notFoundTitle: {
          fontSize: 18,
          fontWeight: '800',
          color: colors.text,
          marginBottom: spacing.sm,
        },
        backLink: { padding: spacing.sm },
        backLinkText: { color: colors.primary, fontSize: 16, fontWeight: '700' },
      }),
    [colors, shadows],
  );

  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.notFoundTitle}>{strings.task.notFound}</Text>
          <Pressable onPress={() => navigation.goBack()} style={styles.backLink}>
            <Text style={styles.backLinkText}>{strings.actions.goBack}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isCompleted = task.status === 'completed';

  const handleDelete = () => {
    Alert.alert(strings.alerts.deleteTitle, strings.alerts.deleteMessage(task.title), [
      { text: strings.actions.cancel, style: 'cancel' },
      {
        text: strings.actions.delete,
        style: 'destructive',
        onPress: () => {
          deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.heroCard, isCompleted ? styles.heroDone : styles.heroPending]}>
          <Text style={styles.heroLabel}>
            {isCompleted ? strings.task.statusCompleted : strings.task.statusPending}
          </Text>
          <Text style={[styles.heroTitle, isCompleted && styles.titleCompleted]}>
            {task.title}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>{strings.task.description}</Text>
          <Text style={styles.body}>{task.description || strings.task.noDescription}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>{strings.task.createdDate}</Text>
          <Text style={styles.body}>{formatCreatedDate(task.createdAt)}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => navigation.navigate('EditTask', { taskId: task.id })}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryButtonText}>{strings.actions.editTask}</Text>
        </Pressable>

        <Pressable
          onPress={() => toggleTaskStatus(task.id)}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.primaryButtonText}>
            {isCompleted ? strings.actions.markPending : strings.actions.markCompleted}
          </Text>
        </Pressable>

        <Pressable
          onPress={handleDelete}
          style={({ pressed }) => [styles.dangerButton, pressed && styles.pressed]}
        >
          <Text style={styles.dangerButtonText}>{strings.actions.deleteTask}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
