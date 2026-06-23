import { Platform } from 'react-native';

export type ThemeColors = {
  background: string;
  backgroundAlt: string;
  surface: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  accent: string;
  text: string;
  textSecondary: string;
  border: string;
  success: string;
  successLight: string;
  danger: string;
  dangerLight: string;
  warning: string;
  warningLight: string;
  overlay: string;
  quoteCard: string;
  quoteLabel: string;
  quoteText: string;
  quoteMuted: string;
  quoteRefreshBg: string;
  onPrimary: string;
  heroBorder: string;
  deleteBorder: string;
  statusDoneBorder: string;
  statusPendingBorder: string;
};

export const lightColors: ThemeColors = {
  background: '#F5F3FF',
  backgroundAlt: '#EDE9FE',
  surface: '#FFFFFF',
  primary: '#6366F1',
  primaryDark: '#4F46E5',
  primaryLight: '#EEF2FF',
  accent: '#8B5CF6',
  text: '#1E1B4B',
  textSecondary: '#64748B',
  border: '#E2E8F0',
  success: '#10B981',
  successLight: '#D1FAE5',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  overlay: 'rgba(99, 102, 241, 0.08)',
  quoteCard: '#4F46E5',
  quoteLabel: '#C7D2FE',
  quoteText: '#FFFFFF',
  quoteMuted: '#C7D2FE',
  quoteRefreshBg: 'rgba(255,255,255,0.14)',
  onPrimary: '#FFFFFF',
  heroBorder: '#E2E8F0',
  deleteBorder: '#FECACA',
  statusDoneBorder: '#A7F3D0',
  statusPendingBorder: '#FDE68A',
};

export const darkColors: ThemeColors = {
  background: '#0B1020',
  backgroundAlt: '#1E1B4B',
  surface: '#151B2E',
  primary: '#818CF8',
  primaryDark: '#6366F1',
  primaryLight: '#312E81',
  accent: '#A78BFA',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  border: '#2D3748',
  success: '#34D399',
  successLight: '#064E3B',
  danger: '#F87171',
  dangerLight: '#450A0A',
  warning: '#FBBF24',
  warningLight: '#451A03',
  overlay: 'rgba(129, 140, 248, 0.12)',
  quoteCard: '#312E81',
  quoteLabel: '#C7D2FE',
  quoteText: '#F8FAFC',
  quoteMuted: '#A5B4FC',
  quoteRefreshBg: 'rgba(255,255,255,0.1)',
  onPrimary: '#FFFFFF',
  heroBorder: '#2D3748',
  deleteBorder: '#7F1D1D',
  statusDoneBorder: '#065F46',
  statusPendingBorder: '#78350F',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
};

export function createShadows(colors: ThemeColors) {
  return {
    card: Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.18,
        shadowRadius: 16,
      },
      android: { elevation: 4 },
      default: {},
    }),
    fab: Platform.select({
      ios: {
        shadowColor: colors.primaryDark,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.32,
        shadowRadius: 18,
      },
      android: { elevation: 8 },
      default: {},
    }),
  };
}

// Backward-compatible default export for any remaining static imports
export const colors = lightColors;
