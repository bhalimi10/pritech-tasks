import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ApiQuoteCard } from '../components/ApiQuoteCard';
import { EmptyState } from '../components/EmptyState';
import { FloatingActionButton } from '../components/FloatingActionButton';
import { SearchBar } from '../components/SearchBar';
import { SortToggle, type SortOrder } from '../components/SortToggle';
import { StatusFilterBar } from '../components/StatusFilterBar';
import { TaskItem } from '../components/TaskItem';
import { TaskStatsCard } from '../components/TaskStatsCard';
import { ThemeToggle } from '../components/ThemeToggle';
import { strings } from '../constants/strings';
import { spacing } from '../constants/theme';
import { useTasks } from '../context/TasksContext';
import { useTheme } from '../context/ThemeContext';
import type { RootStackParamList } from '../navigation/types';
import type { StatusFilter } from '../types/task';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskList'>;

export function TaskListScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { tasks, isLoading, isImporting, deleteTask, deleteAllTasks, toggleTaskStatus, importSampleTasks } =
    useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [refreshing, setRefreshing] = useState(false);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        centered: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
        },
        listContent: { padding: spacing.md, paddingBottom: 100, flexGrow: 1 },
        hero: {
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: spacing.md,
        },
        heroText: {
          flex: 1,
          paddingRight: spacing.sm,
        },
        heroTitle: {
          fontSize: 32,
          fontWeight: '900',
          color: colors.text,
          letterSpacing: -0.5,
        },
        heroSubtitle: {
          fontSize: 15,
          color: colors.textSecondary,
          marginTop: spacing.xs,
          fontWeight: '500',
        },
        footer: {
          flexDirection: 'row',
          gap: spacing.sm,
          padding: spacing.md,
          paddingBottom: spacing.sm,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
        },
        footerButton: {
          flex: 1,
          borderRadius: 14,
          paddingVertical: spacing.sm + 4,
          alignItems: 'center',
          justifyContent: 'center',
        },
        importButton: {
          backgroundColor: colors.primaryLight,
          borderWidth: 1,
          borderColor: colors.backgroundAlt,
        },
        importButtonText: {
          color: colors.primaryDark,
          fontSize: 15,
          fontWeight: '700',
        },
        deleteAllButton: {
          backgroundColor: colors.dangerLight,
          borderWidth: 1,
          borderColor: colors.deleteBorder,
        },
        deleteAllButtonText: {
          color: colors.danger,
          fontSize: 15,
          fontWeight: '700',
        },
        buttonPressed: { opacity: 0.9 },
        buttonDisabled: { opacity: 0.6 },
      }),
    [colors],
  );

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      const matchesSearch = !query || task.title.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === 'all' ? true : task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    return filtered.sort((a, b) => {
      const aTime = new Date(a.createdAt).getTime();
      const bTime = new Date(b.createdAt).getTime();
      return sortOrder === 'newest' ? bTime - aTime : aTime - bTime;
    });
  }, [tasks, searchQuery, statusFilter, sortOrder]);

  const handleImport = async () => {
    try {
      const count = await importSampleTasks();
      Alert.alert(
        strings.alerts.importSuccessTitle,
        strings.alerts.importSuccessMessage(count),
      );
    } catch {
      Alert.alert(strings.alerts.importErrorTitle, strings.alerts.importErrorMessage);
    }
  };

  const handleDeleteAll = () => {
    Alert.alert(
      strings.alerts.deleteAllTitle,
      strings.alerts.deleteAllMessage(tasks.length),
      [
        { text: strings.actions.cancel, style: 'cancel' },
        {
          text: strings.actions.deleteAll,
          style: 'destructive',
          onPress: deleteAllTasks,
        },
      ],
    );
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setRefreshing(false);
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={
          <View>
            <View style={styles.hero}>
              <View style={styles.heroText}>
                <Text style={styles.heroTitle}>{strings.app.taskListTitle}</Text>
                <Text style={styles.heroSubtitle}>{strings.app.tagline}</Text>
              </View>
              <ThemeToggle />
            </View>

            {tasks.length > 0 ? <TaskStatsCard tasks={tasks} /> : null}

            <ApiQuoteCard />

            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
            <StatusFilterBar
              value={statusFilter}
              onChange={setStatusFilter}
              tasks={tasks}
            />
            {tasks.length > 0 ? (
              <SortToggle value={sortOrder} onChange={setSortOrder} />
            ) : null}

            {tasks.length === 0 ? (
              <EmptyState
                title={strings.empty.noTasksTitle}
                message={strings.empty.noTasksMessage}
              />
            ) : filteredTasks.length === 0 ? (
              <EmptyState
                title={strings.empty.noResultsTitle}
                message={strings.empty.noResultsMessage}
              />
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
            onToggleStatus={() => toggleTaskStatus(item.id)}
            onDelete={() => deleteTask(item.id)}
          />
        )}
      />

      <View style={styles.footer}>
        <Pressable
          onPress={handleImport}
          disabled={isImporting}
          style={({ pressed }) => [
            styles.footerButton,
            styles.importButton,
            pressed && styles.buttonPressed,
            isImporting && styles.buttonDisabled,
          ]}
        >
          {isImporting ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <Text style={styles.importButtonText}>{strings.actions.importExamples}</Text>
          )}
        </Pressable>

        {tasks.length > 0 ? (
          <Pressable
            onPress={handleDeleteAll}
            style={({ pressed }) => [
              styles.footerButton,
              styles.deleteAllButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.deleteAllButtonText}>{strings.actions.deleteAll}</Text>
          </Pressable>
        ) : null}
      </View>

      <FloatingActionButton
        label={strings.actions.addTask.replace('+ ', '')}
        onPress={() => navigation.navigate('AddTask')}
      />
    </SafeAreaView>
  );
}
