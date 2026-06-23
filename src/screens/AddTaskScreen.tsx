import { useMemo } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TaskForm } from '../components/TaskForm';
import { strings } from '../constants/strings';
import { useTasks } from '../context/TasksContext';
import { useTheme } from '../context/ThemeContext';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTask'>;

export function AddTaskScreen({ navigation }: Props) {
  const { addTask } = useTasks();
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        flex: { flex: 1 },
      }),
    [colors],
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.flex}>
        <TaskForm
          submitLabel={strings.actions.saveTask}
          onSubmit={(values) => {
            const task = addTask(values);
            navigation.replace('TaskDetail', { taskId: task.id });
          }}
        />
      </View>
    </SafeAreaView>
  );
}
