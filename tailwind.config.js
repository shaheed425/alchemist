/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173F32',
          dark: '#102C23',
          light: '#215746',
        },
        leaf: {
          DEFAULT: '#63804A',
          light: '#7E9C63',
        },
        gold: {
          DEFAULT: '#E5BC46',
          hover: '#D4A82F',
          soft: '#FBF4DC',
        },
        ivory: '#F7F7EF',
        ink: '#18251E',
        muted: '#66736B',
      },
      fontFamily: {
        sans: ['Century Gothic', 'Jost', 'Outfit', 'Noto Sans Malayalam', 'system-ui', 'sans-serif'],
        serif: ['Century Gothic', 'Jost', 'Outfit', 'Noto Sans Malayalam', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

