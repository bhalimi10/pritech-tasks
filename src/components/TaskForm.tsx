import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { strings } from '../constants/strings';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import type { TaskFormErrors, TaskFormValues } from '../types/task';
import { hasValidationErrors, validateTaskForm } from '../utils/validation';

interface TaskFormProps {
  initialValues?: TaskFormValues;
  submitLabel: string;
  onSubmit: (values: TaskFormValues) => void;
}

const defaultValues: TaskFormValues = {
  title: '',
  description: '',
};

export function TaskForm({
  initialValues = defaultValues,
  submitLabel,
  onSubmit,
}: TaskFormProps) {
  const { colors, shadows } = useTheme();
  const [values, setValues] = useState<TaskFormValues>(initialValues);
  const [errors, setErrors] = useState<TaskFormErrors>({});
  const [touched, setTouched] = useState<{ title?: boolean; description?: boolean }>({});

  const styles = useMemo(
    () =>
      StyleSheet.create({
        flex: { flex: 1 },
        container: { padding: spacing.md, gap: spacing.md },
        field: { gap: spacing.xs },
        label: { fontSize: 14, fontWeight: '600', color: colors.text },
        input: {
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: radius.md,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm + 2,
          fontSize: 16,
          color: colors.text,
          ...shadows.card,
        },
        textArea: { minHeight: 120, paddingTop: spacing.sm + 2 },
        inputError: { borderColor: colors.danger },
        errorText: { color: colors.danger, fontSize: 13 },
        button: {
          backgroundColor: colors.primary,
          borderRadius: radius.md,
          paddingVertical: spacing.md,
          alignItems: 'center',
          marginTop: spacing.sm,
          ...shadows.card,
        },
        buttonPressed: { backgroundColor: colors.primaryDark },
        buttonText: { color: colors.onPrimary, fontSize: 16, fontWeight: '700' },
      }),
    [colors, shadows],
  );

  const handleSubmit = () => {
    const nextErrors = validateTaskForm(values);
    setErrors(nextErrors);
    setTouched({ title: true, description: true });

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
    });
  };

  const handleBlur = (field: keyof TaskFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateTaskForm(values));
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.flex}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.field}>
          <Text style={styles.label}>{strings.form.titleLabel}</Text>
          <TextInput
            value={values.title}
            onChangeText={(title) => setValues((prev) => ({ ...prev, title }))}
            onBlur={() => handleBlur('title')}
            placeholder={strings.form.titlePlaceholder}
            placeholderTextColor={colors.textSecondary}
            style={[styles.input, touched.title && errors.title && styles.inputError]}
            maxLength={80}
          />
          {touched.title && errors.title ? (
            <Text style={styles.errorText}>{errors.title}</Text>
          ) : null}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>{strings.form.descriptionLabel}</Text>
          <TextInput
            value={values.description}
            onChangeText={(description) => setValues((prev) => ({ ...prev, description }))}
            onBlur={() => handleBlur('description')}
            placeholder={strings.form.descriptionPlaceholder}
            placeholderTextColor={colors.textSecondary}
            style={[
              styles.input,
              styles.textArea,
              touched.description && errors.description && styles.inputError,
            ]}
            multiline
            numberOfLines={4}
            maxLength={300}
            textAlignVertical="top"
          />
          {touched.description && errors.description ? (
            <Text style={styles.errorText}>{errors.description}</Text>
          ) : null}
        </View>

        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>{submitLabel}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
