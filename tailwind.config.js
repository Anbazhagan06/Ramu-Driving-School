/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FEC415',
          light: '#FDE047',
          dark: '#CA8A04',
          50: '#FEFCE8',
          100: '#FEF9C3',
          200: '#FEF08A',
          500: '#FEC415',
          600: '#CA8A04',
          700: '#A16207',
        },
        dark: {
          DEFAULT: '#1A1A2E',
          light: '#222240',
          800: '#16162A',
          900: '#0F0F1F',
        },
        gray: {
          50: '#F8F9FA',
          100: '#F1F3F5',
          200: '#E9ECEF',
          300: '#DEE2E6',
          400: '#ADB5BD',
          500: '#6C757D',
          600: '#495057',
          700: '#343A40',
          800: '#212529',
          900: '#2D2D2E',
        },
      },
      fontFamily: {
        sans: ['Coolvetica', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Coolvetica', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'yellow': '0 8px 30px rgba(254, 196, 21, 0.25)',
        'yellow-lg': '0 12px 40px rgba(254, 196, 21, 0.3)',
      },
    },
  },
  plugins: [],
}
