/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090b',
        charcoal: '#111114',
        surface: '#17171b',
        cream: '#f5f4f0',
        amberGlow: '#f59e0b',
        coral: '#f96332',
        ember: '#dc4520',
      },
      fontFamily: {
        display: [
          '"Space Grotesk"',
          '"SF Pro Display"',
          '"Segoe UI"',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"Inter"',
          '"SF Pro Text"',
          '"Segoe UI"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        mono: ['"JetBrains Mono"', '"Cascadia Code"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        ambientPulse: {
          '0%, 100%': { opacity: '0.72', transform: 'scale(1)' },
          '50%': { opacity: '0.96', transform: 'scale(1.06)' },
        },
        emblemDrift: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(4deg) scale(1.02)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'ambient-pulse': 'ambientPulse 7s ease-in-out infinite',
        'emblem-drift': 'emblemDrift 12s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
