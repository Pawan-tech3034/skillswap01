/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        midnight: '#0B1020',
        'midnight-light': '#121933',
        violet: {
          DEFAULT: '#7C5CFF',
          glow: '#9B82FF',
        },
        cyan: {
          DEFAULT: '#22D3EE',
        },
        gold: {
          DEFAULT: '#FBBF24',
        },
        mint: {
          DEFAULT: '#34D399',
        },
        coral: {
          DEFAULT: '#FB7185',
        },
      },
      boxShadow: {
        glass: '0 8px 32px rgba(5, 8, 22, 0.38)',
        'glow-violet': '0 0 28px rgba(124, 92, 255, 0.28)',
        'glow-cyan': '0 0 24px rgba(34, 211, 238, 0.22)',
        'glow-gold': '0 0 24px rgba(251, 191, 36, 0.25)',
      },
    },
  },
  plugins: [],
};
