/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // 1. Branding - More vibrant EU-India Palette
        primary: "#1d4ed8",    // Deep EU Blue
        secondary: "#f97316",  // Vibrant Indian Orange
        accent: "#3b82f6",     // Soft Blue
        surface: "#F8FAFC",    
        border: "#E2E8F0",
        text: "#0F172A",
        "aura-blue": "#1e3a8a",
        "aura-orange": "#c2410c"
      },
      backgroundImage: {
        'aura-gradient': 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 40%, #f97316 100%)',
        'aura-soft': 'linear-gradient(to right, rgba(29, 78, 216, 0.05), rgba(249, 115, 22, 0.05))',
        'aura-dark': 'linear-gradient(135deg, #020617 0%, #0f172a 20%, #1e3a8a 40%, #c2410c 70%, #020617 100%)',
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