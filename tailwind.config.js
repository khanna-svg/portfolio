/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        'primary-hover': 'var(--primary-hover)',
        'dark-bg': '#111111',
        'dark-card': '#1f1f1f',
        'dark-border': '#333333',
        'light-bg': '#ffffff',
        'light-card': '#f8f9fa',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        sans: ['"Open Sans"', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
