import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { strings } from '../constants/strings';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { fetchDailyQuote } from '../services/api';

export function ApiQuoteCard() {
  const { colors, shadows } = useTheme();
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: colors.quoteCard,
          borderRadius: radius.lg,
          padding: spacing.md,
          marginBottom: spacing.md,
          ...shadows.card,
        },
        headerRow: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: spacing.sm,
        },
        label: {
          fontSize: 12,
          fontWeight: '700',
          color: colors.quoteLabel,
          textTransform: 'uppercase',
          letterSpacing: 0.6,
        },
        refreshButton: {
          backgroundColor: colors.quoteRefreshBg,
          borderRadius: radius.pill,
          paddingHorizontal: spacing.sm + 2,
          paddingVertical: spacing.xs,
        },
        refreshText: { color: colors.quoteText, fontSize: 12, fontWeight: '700' },
        quote: {
          fontSize: 16,
          fontWeight: '600',
          color: colors.quoteText,
          lineHeight: 24,
          marginBottom: spacing.xs,
        },
        author: { fontSize: 14, color: colors.quoteMuted, fontStyle: 'italic' },
        error: { fontSize: 14, color: colors.danger },
      }),
    [colors, shadows],
  );

  const loadQuote = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchDailyQuote();
      setQuote(data.content);
      setAuthor(data.author);
      setError('');
    } catch {
      setError(strings.quote.error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadQuote();
  }, [loadQuote]);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>{strings.quote.label}</Text>
        <Pressable onPress={loadQuote} disabled={loading} style={styles.refreshButton}>
          <Text style={styles.refreshText}>{strings.quote.refresh}</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator color={colors.onPrimary} />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <>
          <Text style={styles.quote}>"{quote}"</Text>
          <Text style={styles.author}>— {author}</Text>
        </>
      )}
    </View>
  );
}
