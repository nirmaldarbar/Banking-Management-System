/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Colours taken 1:1 from the original Swing screens
        atm: '#417D80', // new Color(65,125,128)   - ATM screen buttons / text fields
        'form-1': '#DEFFE4', // new Color(222,255,228)  - Signup page 1
        'form-2': '#FCD04C', // new Color(252,208,76)   - Signup page 2
        'form-3': '#D7FCFC', // new Color(215,252,252)  - Signup page 3
        receipt: '#FFCCCC', // new Color(255,204,204)  - Mini statement
      },
      fontFamily: {
        raleway: ['Raleway', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
