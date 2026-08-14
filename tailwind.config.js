/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        // Palette extraite fidèlement du logo Amanouz
        primary: {
          DEFAULT: '#1B3A2F', // Vert profond (logo)
          foreground: '#FAF8F5',
          50: '#F0F4F1',
          100: '#D9E2DC',
          200: '#B3C5B9',
          300: '#8DA896',
          400: '#678B73',
          500: '#416E50',
          600: '#1B3A2F',
          700: '#162F26',
          800: '#10241D',
          900: '#0A1914',
        },
        gold: {
          DEFAULT: '#B8935A', // Doré (logo)
          foreground: '#FFFFFF',
          50: '#FAF6EF',
          100: '#F2E8D4',
          200: '#E5D1A9',
          300: '#D8BA7E',
          400: '#CBA353',
          500: '#B8935A',
          600: '#9A7A47',
          700: '#7C6238',
          800: '#5E492A',
          900: '#40311B',
        },
        cream: '#FAF8F5', // Blanc cassé
        stone: {
          50: '#F8F7F4',
          100: '#F1EFEA',
          200: '#E5E2DA',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(0 84% 60%)',
          foreground: 'hsl(0 0% 98%)',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-up': 'fade-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
