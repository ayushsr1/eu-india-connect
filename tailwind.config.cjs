/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // 1. Branding
        primary: "#2563EB",   // blue (main action color)
        surface: "#F8FAFC",   // background
        border: "#E2E8F0",
        text: "#0F172A"
      },
      fontFamily: {
        // 2. Typography (Standard Professional Stack)
        sans: ['Inter', 'sans-serif'],
      },
      container: {
        // 3. Mobile Responsiveness (The Fix)
        center: true,
        padding: {
          DEFAULT: '0.50rem',
          sm: '1rem',
          lg: '1.5rem',
          xl: '1.5rem',
        },
      },
      spacing: {
        // 4. Consistent Section Padding
        'section': '4rem', 
      },
      borderRadius: {
        // 5. Professional Curves
        'gov': '0.5rem',
      },
      keyframes: {
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },    
      animation: { 
        // 6. Smoothness
        ticker: "ticker 25s linear infinite",
        'fade-in': "fadeIn 0.5s ease-in-out",
      }
    },
  },
  plugins: [],
}