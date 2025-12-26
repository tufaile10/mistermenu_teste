/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Work Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#FF5722',
          secondary: '#212121',
          accent: '#FFC107',
        },
        surface: {
          base: '#FFFFFF',
          muted: '#F5F5F5',
        },
      },
      boxShadow: {
        soft: '0px 10px 40px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}

