/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '420px',
      },
      colors: {
        forest: {
          50: '#f0f5f3',
          100: '#ddeae4',
          200: '#bcd7cd',
          300: '#91beb0',
          400: '#64a08f',
          500: '#428373',
          600: '#31695d',
          700: '#27544b',
          800: '#21443d',
          900: '#153C32', // Brand Primary
          950: '#0c231d',
        },
        sage: {
          50: '#f4f7f5',
          100: '#e5ede7',
          200: '#cedec2',
          300: '#adc8b5',
          400: '#82A88B', // Brand Accent Fresh Green
          500: '#699173',
          600: '#52755b',
          700: '#425d49',
          800: '#374b3d',
          900: '#2e3e33',
        },
        charcoal: {
          50: '#f6f7f6',
          100: '#e2e4e3',
          200: '#c5c8c6',
          300: '#a1a6a3',
          400: '#7d8380',
          500: '#636966',
          600: '#4e5350',
          700: '#404441',
          800: '#353936',
          900: '#202522', // Brand Dark
          950: '#121513',
        },
        warm: {
          50: '#FFFFFF',
          100: '#FCFCFA',
          200: '#F8F8F4', // Brand Secondary Warm Off-White
          300: '#F0EFEA',
          400: '#E8EBE7', // Brand Borders
          500: '#D5D8D3',
        }
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-heading)', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'DM Sans', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'DM Sans', 'system-ui', 'sans-serif'],
        card: ['var(--font-card)', 'Lora', 'Georgia', 'serif'],
        serif: ['var(--font-card)', 'Lora', 'Georgia', 'serif'],
      },
      boxShadow: {
        'subtle': '0 2px 8px -2px rgba(21, 60, 50, 0.05), 0 1px 4px -1px rgba(21, 60, 50, 0.03)',
        'premium': '0 12px 32px -4px rgba(21, 60, 50, 0.08), 0 4px 12px -2px rgba(21, 60, 50, 0.04)',
        'hover': '0 20px 40px -8px rgba(21, 60, 50, 0.12), 0 8px 16px -4px rgba(21, 60, 50, 0.06)',
      }
    },
  },
  plugins: [],
};
