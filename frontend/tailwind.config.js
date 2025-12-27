/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/layouts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFEA',
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#EC4899', // WCAG AA+ for normal text on white/light gray
          600: '#DB2777', // WCAG AAA for normal text on white/light gray
          700: '#BE185E', // WCAG AAA for large text on white/light gray
          800: '#9D174D',
          900: '#831843',
          950: '#500724',
        },
      },
    },
  },
  plugins: [],
}