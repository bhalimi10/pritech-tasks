import { useMemo } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TaskForm } from '../components/TaskForm';
import { strings } from '../constants/strings';
import { spacing } from '../constants/theme';
import { useTasks } from '../context/TasksContext';
import { useTheme } from '../context/ThemeContext';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'EditTask'>;

export function EditTaskScreen({ route, navigation }: Props) {
  const { taskId } = route.params;
  const { getTaskById, updateTask } = useTasks();
  const { colors } = useTheme();
  const task = getTaskById(taskId);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        flex: { flex: 1 },
        centered: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          padding: spacing.lg,
        },
        notFound: {
          fontSize: 16,
          color: colors.textSecondary,
          marginBottom: spacing.md,
        },
        backText: { color: colors.primary, fontWeight: '700', fontSize: 16 },
      }),
    [colors],
  );

  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.notFound}>{strings.task.notFound}</Text>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>{strings.actions.goBack}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.flex}>
        <TaskForm
          initialValues={{ title: task.title, description: task.description }}
          submitLabel={strings.actions.updateTask}
          onSubmit={(values) => {
            updateTask(task.id, values);
            navigation.goBack();
          }}
        />
      </View>
    </SafeAreaView>
  );
}
