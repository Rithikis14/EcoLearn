/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        eco: {
          canvas: '#F6F7F4',
          surface: '#FFFFFF',
          muted: '#EEF2EC',
          border: '#E2E8DF',
          ink: '#11241B',
          'ink-muted': '#475B51',
          forest: '#1B7A4E',
          'forest-dark': '#145C3B',
          'forest-soft': '#E6F4EC',
          amber: '#D97706',
          'amber-soft': '#FEF3C7',
          teal: '#0E7490',
          'teal-soft': '#ECFEFF',
        },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(17, 36, 27, 0.05), 0 1px 2px -1px rgba(17, 36, 27, 0.04)',
        'card-hover': '0 12px 24px -8px rgba(17, 36, 27, 0.1), 0 4px 8px -4px rgba(17, 36, 27, 0.04)',
      },
    },
  },
  plugins: [],
};
