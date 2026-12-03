/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        jakarta: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      colors: {
        crimson: {
          deep: '#4A0B13',
          DEFAULT: '#6D121D',
          bright: '#8A1B2A',
        },
        espresso: '#140C08',
        mahogany: '#1A0F0A',
        ivory: '#FAF4E8',
        gold: {
          light: '#F7E199',
          mid: '#C89B3C',
          dark: '#8E6518',
        },
      },
    },
  },
  plugins: [],
};
