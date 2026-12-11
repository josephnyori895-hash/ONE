/**
 * ONE design tokens.
 *
 * Base scales (colour, space, radius, type, motion, layers) live here.
 * Screens read the semantic layer (`lightTheme` / `darkTheme`) instead of
 * raw hex values, so a palette change is one edit.
 *
 * The semantic values match `src/constants/theme.ts` today, so nothing on
 * screen changes.
 */

/* Colour scales ----------------------------------------------------------- */

export const palette = {
  neutral: {
    0: '#ffffff',
    50: '#f7f8f9',
    100: '#f0f0f3',
    200: '#e0e1e6',
    300: '#c9cbd2',
    400: '#9ea1aa',
    500: '#60646c',
    600: '#4a4d55',
    700: '#2e3135',
    800: '#212225',
    900: '#131416',
    1000: '#000000',
  },
  brand: {
    50: '#e6f4fe',
    100: '#cce8fd',
    200: '#99d1fb',
    300: '#66baf9',
    400: '#3c9ffe',
    500: '#208aef',
    600: '#0274df',
    700: '#0258b0',
    800: '#014592',
    900: '#012e69',
  },
  success: { 500: '#1a9d5a' },
  warning: { 500: '#c98a00' },
  danger: { 500: '#d1343f' },
} as const;

/* Semantic layer ---------------------------------------------------------- */

export type ColorScheme = 'light' | 'dark';

export type SemanticColor =
  | 'background'
  | 'surface'
  | 'surfaceRaised'
  | 'surfaceSelected'
  | 'border'
  | 'text'
  | 'textSecondary'
  | 'textInverse'
  | 'accent'
  | 'accentPressed'
  | 'onAccent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'focusRing';

export type Theme = {
  scheme: ColorScheme;
  color: Record<SemanticColor, string>;
};

export const lightTheme: Theme = {
  scheme: 'light',
  color: {
    background: palette.neutral[0],
    surface: palette.neutral[100],
    surfaceRaised: palette.neutral[0],
    surfaceSelected: palette.neutral[200],
    border: palette.neutral[200],
    text: palette.neutral[1000],
    textSecondary: palette.neutral[500],
    textInverse: palette.neutral[0],
    accent: palette.brand[600],
    accentPressed: palette.brand[700],
    onAccent: palette.neutral[0],
    success: palette.success[500],
    warning: palette.warning[500],
    danger: palette.danger[500],
    focusRing: palette.brand[500],
  },
};

export const darkTheme: Theme = {
  scheme: 'dark',
  color: {
    background: palette.neutral[1000],
    surface: palette.neutral[800],
    surfaceRaised: palette.neutral[700],
    surfaceSelected: palette.neutral[700],
    border: palette.neutral[700],
    text: palette.neutral[0],
    textSecondary: palette.neutral[300],
    textInverse: palette.neutral[1000],
    accent: palette.brand[400],
    accentPressed: palette.brand[300],
    onAccent: palette.neutral[1000],
    success: palette.success[500],
    warning: palette.warning[500],
    danger: palette.danger[500],
    focusRing: palette.brand[300],
  },
};

export const themes: Record<ColorScheme, Theme> = {
  light: lightTheme,
  dark: darkTheme,
};

/* Space ------------------------------------------------------------------- */

export const space = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

/* Radius ------------------------------------------------------------------ */

export const radius = {
  none: 0,
  sm: 6,
  md: 12,
  lg: 20,
  xl: 28,
  full: 9999,
} as const;

/* Type -------------------------------------------------------------------- */

export const typography = {
  family: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  size: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    xxxl: 34,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  letterSpacing: {
    tight: -0.2,
    normal: 0,
    wide: 0.4,
  },
} as const;

/* Motion ------------------------------------------------------------------ */

export const motion = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
  },
  stagger: 50,
} as const;

/* Layers ------------------------------------------------------------------ */

export const layer = {
  base: 0,
  raised: 10,
  overlay: 100,
  modal: 1000,
  toast: 2000,
} as const;
