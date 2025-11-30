export const colors = {
  primary: '#5DB0B0',
  primaryLight: '#7DC4C4',
  background: '#FFFFFF',
  inputBackground: '#F5F5F5',
  textPrimary: '#1A1A1A',
  textSecondary: '#888888',
  textCompleted: '#AAAAAA',
  checkboxUnchecked: '#1A1A1A',
  checkboxChecked: '#5DB0B0',
  checkmark: '#FFFFFF',
  deleteBackground: '#FF4444',
  deleteText: '#FFFFFF',
  shadow: 'rgba(0, 0, 0, 0.1)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const typography = {
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  body: {
    fontSize: 18,
    fontWeight: '400' as const,
  },
  bodyCompleted: {
    fontSize: 18,
    fontWeight: '400' as const,
    textDecorationLine: 'line-through' as const,
  },
} as const;

export const layout = {
  checkboxSize: 24,
  checkboxBorderRadius: 6,
  fabSize: 56,
  todoItemHeight: 56,
  inputHeight: 56,
  deleteButtonWidth: 80,
} as const;

export const animation = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
  },
  spring: {
    damping: 15,
    stiffness: 150,
  },
} as const;

