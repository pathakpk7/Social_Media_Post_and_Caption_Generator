/**
 * Design Tokens for AI Social Studio
 * Centralized design system values for consistency
 */

export const tokens = {
  // Colors
  colors: {
    background: {
      DEFAULT: '#0B1020',
      surface: '#141C2F',
      card: '#1A2338',
    },
    primary: {
      DEFAULT: '#7C5CFC',
      50: '#F5F0FF',
      100: '#EBE0FF',
      200: '#D7C1FF',
      300: '#C3A2FF',
      400: '#AF83FF',
      500: '#7C5CFC',
      600: '#5C3FE8',
      700: '#3C22D4',
      800: '#1C05C0',
      900: '#0C0080',
    },
    secondary: {
      DEFAULT: '#34D3FF',
      50: '#E8FCFF',
      100: '#D1F8FF',
      200: '#A3F0FF',
      300: '#75E8FF',
      400: '#47E0FF',
      500: '#34D3FF',
      600: '#1BB3E8',
      700: '#0293D1',
      800: '#0073BA',
      900: '#0053A3',
    },
    success: {
      DEFAULT: '#00D084',
      50: '#E8FFF5',
      100: '#C1FFE6',
      200: '#8AFFD7',
      300: '#53FFC8',
      400: '#1CFFB9',
      500: '#00D084',
      600: '#00A86A',
      700: '#008050',
      800: '#005836',
      900: '#00301C',
    },
    warning: {
      DEFAULT: '#FFB547',
      50: '#FFF8EB',
      100: '#FFEBD1',
      200: '#FFD7A3',
      300: '#FFC375',
      400: '#FFAF47',
      500: '#FFB547',
      600: '#E8941B',
      700: '#D17300',
      800: '#BA5200',
      900: '#A33100',
    },
    danger: {
      DEFAULT: '#FF5A7A',
      50: '#FFE8EB',
      100: '#FFD1D7',
      200: '#FFA3AF',
      300: '#FF7587',
      400: '#FF475F',
      500: '#FF5A7A',
      600: '#E83C5C',
      700: '#D11E3E',
      800: '#BA0020',
      900: '#A30000',
    },
    text: {
      primary: '#F7F9FC',
      secondary: '#A7B1C5',
      muted: '#7D879A',
    },
    border: {
      DEFAULT: '#2D3B55',
      light: '#3D4B65',
      lighter: '#4D5B75',
    },
  },

  // Typography
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
    },
    fontSize: {
      hero: '3rem',
      display: '2.5rem',
      heading: '1.875rem',
      subheading: '1.5rem',
      title: '1.25rem',
      body: '1rem',
      small: '0.875rem',
      caption: '0.75rem',
    },
    lineHeight: {
      tight: '1.1',
      normal: '1.5',
      relaxed: '1.6',
    },
    letterSpacing: {
      tight: '-0.02em',
      normal: '0',
      wide: '0.02em',
    },
  },

  // Spacing
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },

  // Border Radius
  radius: {
    sm: '0.375rem',
    DEFAULT: '0.5rem',
    md: '0.625rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.25rem',
    '3xl': '1.5rem',
    full: '9999px',
  },

  // Shadows
  shadow: {
    glass: '0 8px 32px rgba(0, 0, 0, 0.3)',
    glow: '0 0 20px rgba(124, 92, 252, 0.3)',
    glowLg: '0 0 40px rgba(124, 92, 252, 0.4)',
    card: '0 4px 16px rgba(0, 0, 0, 0.2)',
    cardHover: '0 8px 24px rgba(0, 0, 0, 0.3)',
  },

  // Transitions
  transition: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  },

  // Z-index
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },

  // Breakpoints
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // Container widths
  container: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
    full: '100%',
  },
} as const;

export type Tokens = typeof tokens;
