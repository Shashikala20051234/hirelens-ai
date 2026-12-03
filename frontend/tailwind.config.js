/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neutral text and surfaces: the crisp nextjs.org-style foundation.
        ink: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#eaeaea',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        // Indigo / electric blue from the light reference image: primary actions, links, scores.
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#9ca8d8',
          400: '#6c84cc',
          500: '#4860c0',
          600: '#2f50b4',
          700: '#2448a8',
          800: '#1e3a86',
          900: '#1b316d',
          950: '#111f47',
        },
        // Warm orange from the dark reference image: highlights, partial matches, CTAs on dark.
        accent: {
          50: '#fff4ed',
          100: '#ffe3d2',
          200: '#ffc6a5',
          300: '#ffa46e',
          400: '#fc7a32',
          500: '#fc5400',
          600: '#e34a00',
          700: '#b93c00',
          800: '#93310a',
          900: '#7a2c0d',
          950: '#451703',
        },
        // Deep teal and mint from the dark reference image: dark surfaces and success signals.
        teal: {
          50: '#eaf6f0',
          100: '#d2eee0',
          200: '#a6ddc4',
          300: '#6cd890',
          400: '#43be78',
          500: '#2a9e62',
          600: '#1d7a4d',
          700: '#175c40',
          800: '#182424',
          900: '#0c1818',
          950: '#061010',
        },
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'ui-sans-serif', 'system-ui', '"Segoe UI"', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Geist', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.04)',
        lift: '0 12px 32px -16px rgba(0, 0, 0, 0.25)',
        ring: '0 0 0 1px rgba(0, 0, 0, 0.06)',
        brand: '0 8px 24px -12px rgba(36, 72, 168, 0.45)',
      },
      borderRadius: {
        xl2: '0.75rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'fade-in': 'fade-in 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
