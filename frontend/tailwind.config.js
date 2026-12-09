/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: { 800: '#166534', 900: '#052e16', 950: '#031a0d' },
        leaf: { 500: '#22c55e', 600: '#16a34a' },
        earth: { 700: '#78350f', 800: '#451a03' },
      },
    },
  },
  plugins: [],
};
