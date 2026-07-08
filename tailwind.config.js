/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        surface: '#0f0f13',
        primary: '#2563EB', // Electric Blue
        secondary: '#9333EA', // Neon Purple
        accent: '#06B6D4', // Subtle Cyan
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'aurora': 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(147,51,234,0.05), rgba(6,182,212,0.05))',
      }
    },
  },
  plugins: [],
}
