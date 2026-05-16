/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Norse / harvest palette — deep warm charcoal, aged gold, parchment.
        bg: '#1a1714',
        surface: '#242018',
        'surface-2': '#2e2820',
        text: '#f0ebe0',
        muted: '#9a8f7c',
        border: '#3a3328',
        gold: '#c9a84c',
        'gold-soft': '#d9bd6b',
        sage: '#4a7c59',
        amber: '#b8860b',
        terracotta: '#8b4a3a',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
        'slide-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        reveal: 'reveal 480ms cubic-bezier(0.16, 1, 0.3, 1) both',
        breathe: 'breathe 2400ms ease-in-out infinite',
        'slide-in': 'slide-in 320ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 200ms ease-out both',
      },
    },
  },
  plugins: [],
};
