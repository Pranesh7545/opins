/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' }, // medium up
          '100%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite', // medium smooth animation
      }
    },
  },
  plugins: [],
}
