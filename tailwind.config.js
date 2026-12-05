/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      colors: {
        charcoal: {
          DEFAULT: '#161817',
          card: '#1F2220',
          alt: '#1B1E1C',
          ink: '#111412',
        },
        volt: {
          DEFAULT: '#CAFB3D',
          deep: '#B2E326',
          light: '#7AA300',
        },
        paper: {
          DEFAULT: '#F5F8F6',
          alt: '#EAF0EC',
        },
      },
      maxWidth: {
        site: '1600px',
      },
    },
  },
  plugins: [],
};
