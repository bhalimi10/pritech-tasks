import { useMemo } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { strings } from '../constants/strings';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = strings.search.placeholder,
}: SearchBarProps) {
  const { colors, shadows } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: radius.md,
          paddingHorizontal: spacing.md,
          marginBottom: spacing.sm,
          ...shadows.card,
        },
        icon: {
          fontSize: 18,
          color: colors.primary,
          marginRight: spacing.sm,
          fontWeight: '700',
        },
        input: {
          flex: 1,
          paddingVertical: spacing.sm + 4,
          fontSize: 16,
          color: colors.text,
        },
      }),
    [colors, shadows],
  );

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⌕</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
    </View>
  );
}
