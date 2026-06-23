export const strings = {
  app: {
    taskListTitle: 'TaskFlow',
    addTaskTitle: 'New Task',
    editTaskTitle: 'Edit Task',
    taskDetailTitle: 'Task Details',
    tagline: 'Stay organized. Get things done.',
  },
  stats: {
    title: 'Your progress',
    subtitle: (total: number, progress: number) =>
      total === 0 ? 'Add your first task to get started' : `${progress}% of tasks completed`,
    total: 'Total',
    pending: 'Pending',
    done: 'Done',
  },
  sort: {
    newest: 'Newest',
    oldest: 'Oldest',
  },
  quote: {
    label: 'Daily motivation',
    refresh: 'New quote',
    error: 'Unable to load a quote right now.',
    fallbacks: [
      {
        content: 'The secret of getting ahead is getting started.',
        author: 'Mark Twain',
      },
      {
        content: 'Small daily improvements are the key to long-term results.',
        author: 'Unknown',
      },
      {
        content: 'Focus on progress, not perfection.',
        author: 'Unknown',
      },
    ],
  },
  search: {
    placeholder: 'Search by task title...',
  },
  filters: {
    all: 'All',
    pending: 'Pending',
    completed: 'Done',
  },
  empty: {
    noTasksTitle: 'No tasks yet',
    noTasksMessage:
      'Tap "Add Task" to create your first one, or import example tasks to get started.',
    noResultsTitle: 'No tasks found',
    noResultsMessage: 'Try a different search term or change the status filter.',
  },
  actions: {
    importExamples: 'Import examples',
    addTask: '+ Add Task',
    saveTask: 'Save Task',
    updateTask: 'Update Task',
    editTask: 'Edit task',
    darkMode: 'Dark',
    lightMode: 'Light',
    delete: 'Delete',
    cancel: 'Cancel',
    goBack: 'Go back',
    markCompleted: 'Mark as completed',
    markPending: 'Mark as not completed',
    deleteTask: 'Delete task',
    deleteAll: 'Delete all',
  },
  alerts: {
    importSuccessTitle: 'Tasks imported',
    importSuccessMessage: (count: number) =>
      `${count} example tasks were added to your list.`,
    importErrorTitle: 'Import failed',
    importErrorMessage: 'Could not load tasks from the API. Check your internet connection.',
    deleteTitle: 'Delete task',
    deleteMessage: (title: string) => `Are you sure you want to delete "${title}"?`,
    deleteAllTitle: 'Delete all tasks',
    deleteAllMessage: (count: number) =>
      `Are you sure you want to delete all ${count} tasks? This cannot be undone.`,
  },
  form: {
    titleLabel: 'Title *',
    titlePlaceholder: 'e.g. Finish project report',
    descriptionLabel: 'Description',
    descriptionPlaceholder: 'Add a short note about this task (optional)',
  },
  validation: {
    titleRequired: 'Title is required',
    titleMin: (min: number) => `Title must be at least ${min} characters`,
    titleMax: (max: number) => `Title must be at most ${max} characters`,
    descriptionMax: (max: number) => `Description must be at most ${max} characters`,
  },
  task: {
    title: 'Title',
    description: 'Description',
    status: 'Status',
    createdDate: 'Created',
    noDescription: 'No description added.',
    notFound: 'This task no longer exists.',
    statusCompleted: 'Completed',
    statusPending: 'Pending',
    statusNotCompleted: 'Not completed',
  },
  sampleTasks: [
    {
      title: 'Review weekly goals',
      description: 'Check progress and set priorities for the next few days.',
    },
    {
      title: 'Reply to important emails',
      description: 'Clear your inbox and respond to pending messages.',
    },
    {
      title: 'Prepare meeting notes',
      description: 'Summarize key points and action items before the call.',
    },
    {
      title: 'Update task board',
      description: 'Move finished items and add anything newly assigned.',
    },
    {
      title: 'Plan tomorrow',
      description: 'Pick the top three things to focus on in the morning.',
    },
  ],
};
