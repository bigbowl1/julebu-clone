/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        ink: {
          900: '#0b1020',
          850: '#101729',
          800: '#151d33',
          700: '#1d2740',
          600: '#2a3550',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(168,85,247,.25), 0 12px 40px -12px rgba(168,85,247,.45)',
      },
      keyframes: {
        breathe: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(168,85,247,.5)' },
          '50%': { boxShadow: '0 0 0 10px rgba(168,85,247,0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        breathe: 'breathe 2s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
