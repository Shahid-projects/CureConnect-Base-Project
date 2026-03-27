module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c3d66',
          950: '#082f49',
        },
        health: {
          50: '#f9fce4',
          100: '#effbcc',
          200: '#dff799',
          300: '#c4ef66',
          400: '#a3e635',
          500: '#84cc16',
          600: '#65a30d',
          700: '#4d7c0f',
          800: '#3f6212',
          900: '#365314',
          950: '#1a2e05',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'avenir', 'Helvetica', 'Arial', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        medical: '0 10px 30px rgba(15, 117, 207, 0.12)',
        'medical-lg': '0 20px 50px rgba(15, 117, 207, 0.15)',
      },
      borderRadius: {
        'medical': '12px',
        'medical-lg': '16px',
      }
    },
  },
  plugins: [],
}
