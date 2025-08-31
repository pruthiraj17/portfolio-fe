/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        primary: '#FEC544', // Your primary yellow color
      },
      backgroundColor: {
        'dark-primary': '#111827',
        'dark-secondary': '#1F2937',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 }
        }
      },
      animation: {
        blink: 'blink 1s ease-in-out infinite'
      }
    },
  },
  plugins: [],
};
