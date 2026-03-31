/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // 1. Branding
        primary: "#1E3A8A",    // Deep Navy (EU)
        accent: "#F97316",     // Saffron (India)
        secondary: "#0F172A",  // Slate for text
        surface: "#F8FAFC",    // Light grayish-blue bg
        border: "#E2E8F0",
      },
      fontFamily: {
        // 2. Typography (Standard Professional Stack)
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      container: {
        // 3. Mobile Responsiveness (The Fix)
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
        },
      },
      spacing: {
        // 4. Consistent Section Padding
        'section': '5rem', 
      },
      borderRadius: {
        // 5. Professional Curves
        'gov': '0.5rem',
      },
      keyframes: { 
        ticker: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } } 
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