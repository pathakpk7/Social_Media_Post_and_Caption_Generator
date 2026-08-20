/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dynamic background colors using CSS variables
        background: {
          DEFAULT: 'rgb(var(--bg-main, 11 16 32) / <alpha-value>)',
          surface: 'rgb(var(--bg-surface, 20 28 47) / <alpha-value>)',
          card: 'rgb(var(--bg-card, 26 35 56) / <alpha-value>)',
        },
        
        // Brand colors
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
        
        // Status colors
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
        
        // Dynamic text colors
        text: {
          primary: 'rgb(var(--color-text-primary, 247 249 252) / <alpha-value>)',
          secondary: 'rgb(var(--color-text-secondary, 167 177 197) / <alpha-value>)',
          muted: 'rgb(var(--color-text-muted, 125 135 154) / <alpha-value>)',
          dark: '#0F172A',
        },
        
        // Dynamic border colors
        border: {
          DEFAULT: 'rgb(var(--color-border, 45 59 85) / <alpha-value>)',
          light: 'rgb(var(--color-border, 45 59 85) / <alpha-value>)',
          lighter: 'rgb(var(--color-border, 45 59 85) / <alpha-value>)',
        },
        
        // Explicit card color for tailwind bg-card
        card: {
          DEFAULT: 'rgb(var(--bg-card, 26 35 56) / <alpha-value>)',
        }
      },
      
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      
      fontSize: {
        hero: ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        display: ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        heading: ['1.875rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        subheading: ['1.5rem', { lineHeight: '1.4', letterSpacing: '0' }],
        title: ['1.25rem', { lineHeight: '1.5', letterSpacing: '0' }],
        body: ['1rem', { lineHeight: '1.6', letterSpacing: '0' }],
        small: ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        caption: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.02em' }],
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      borderRadius: {
        'sm': '0.375rem',
        'DEFAULT': '0.5rem',
        'md': '0.625rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
        'glow': '0 0 20px rgba(124, 92, 252, 0.3)',
        'glow-lg': '0 0 40px rgba(124, 92, 252, 0.4)',
        'card': '0 4px 16px rgba(0, 0, 0, 0.2)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.3)',
      },
      
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'slide-left': 'slideLeft 0.4s ease-out',
        'slide-right': 'slideRight 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'thinking': 'thinking 1.5s ease-in-out infinite',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(124, 92, 252, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(124, 92, 252, 0.5)' },
        },
        thinking: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
      },
      
      backdropBlur: {
        'glass': '12px',
      },
      
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, #7C5CFC 0%, #34D3FF 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #34D3FF 0%, #00D084 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0B1020 0%, #141C2F 100%)',
      },
    },
  },
  plugins: [],
}
