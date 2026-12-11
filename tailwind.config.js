/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        obsidian: '#070709',
        surface: '#0e0e13',
        elevated: '#14141b',
        ember: '#FF6A0A',
        volt: '#8B5CF6',
      },
    },
  },
  plugins: [],
};
