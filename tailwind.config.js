/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
   extend: {
      fontFamily: { sans: ["Inter", "sans-serif"] },
     colors: {
                primary: '#069074', // Deep Teal / Fresh Green
                'primary-dark': '#046a56',
            },
    },
  },
  plugins: [
  ],
}

