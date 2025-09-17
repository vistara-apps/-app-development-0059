/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 15%, 98%)',
        accent: 'hsl(140, 60%, 50%)',
        primary: 'hsl(210, 90%, 50%)',
        surface: 'hsl(210, 15%, 100%)',
        'text-primary': 'hsl(210, 15%, 15%)',
        'text-secondary': 'hsl(210, 15%, 50%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 20%, 0.1)',
        'modal': '0 12px 32px hsla(210, 15%, 20%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}