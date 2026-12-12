/** @type {import('tailwindcss').Config} */

// Cool slate neutrals with a faint blue cast. Remaps slate/gray/zinc/neutral so every
// existing page inherits the palette without touching individual components.
const ink = {
  50: "#F7F9FC",
  100: "#EEF2F8",
  200: "#E1E7F0",
  300: "#C9D2E0",
  400: "#94A0B8",
  500: "#66728A",
  600: "#4A556C",
  700: "#344057",
  800: "#1F2940",
  900: "#121A2E",
  950: "#0A1020",
};

// Deep EU blue
const eu = {
  50: "#EEF1F9",
  100: "#DCE3F3",
  200: "#B9C6E6",
  300: "#8CA0D2",
  400: "#5B76BA",
  500: "#2F4F9E",
  600: "#17368A",
  700: "#0F2A72",
  800: "#0B2158",
  900: "#081943",
  950: "#050F2B",
};

// Saffron
const saffron = {
  50: "#FFF6E8",
  100: "#FFE8C6",
  200: "#FFD18F",
  300: "#FFB75C",
  400: "#F59A2A",
  500: "#E9780E",
  600: "#C85F06",
  700: "#A04A07",
  800: "#7F3B0B",
  900: "#66320D",
  950: "#3A1805",
};

export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand tokens
        paper: { DEFAULT: "#FFFFFF", 2: "#F4F7FC", 3: "#FFFFFF" },
        ink: { ...ink, DEFAULT: "#0E1529" },
        eu: { ...eu, DEFAULT: "#0F2A72" },
        saffron: { ...saffron, DEFAULT: "#E9780E" },
        verified: { DEFAULT: "#1F6B4A", soft: "#E3EFE8" },
        rule: "#E3E8F1",

        // Legacy token names, repointed
        primary: "#0F2A72",
        secondary: "#E9780E",
        accent: "#2F4F9E",
        surface: "#F4F7FC",
        border: "#E3E8F1",
        text: "#0E1529",
        "aura-blue": "#0B2158",
        "aura-orange": "#A04A07",

        // Palette remaps for legacy utility classes
        slate: ink,
        gray: ink,
        zinc: ink,
        neutral: ink,
        stone: ink,
        blue: eu,
        indigo: eu,
        violet: eu,
        purple: eu,
        sky: eu,
        cyan: eu,
        orange: saffron,
        amber: saffron,
      },
      // `border-ink` was a hard black frame in the old print look; soften it site-wide
      // while text-ink/bg-ink stay dark.
      borderColor: {
        ink: { ...ink, DEFAULT: "#D3DBE7" },
      },
      backgroundImage: {
        'aura-gradient': 'linear-gradient(135deg, #0B2158 0%, #17368A 55%, #2F4F9E 100%)',
        'aura-soft': 'linear-gradient(135deg, #EEF1F9 0%, #FFF6E8 100%)',
        'aura-dark': 'linear-gradient(160deg, #050F2B 0%, #0B2158 60%, #17368A 100%)',
        'brand': 'linear-gradient(110deg, #17368A 0%, #2F4F9E 45%, #E9780E 100%)',
        'saffron-glow': 'linear-gradient(135deg, #F59A2A 0%, #E9780E 50%, #C85F06 100%)',
        'hero-mesh':
          'radial-gradient(60rem 30rem at 85% -10%, rgba(233,120,14,.14), transparent 60%), radial-gradient(50rem 30rem at -10% 10%, rgba(47,79,158,.16), transparent 60%), linear-gradient(180deg, #F7F9FC 0%, #FFFFFF 100%)',
        'dark-mesh':
          'radial-gradient(40rem 24rem at 90% 0%, rgba(233,120,14,.22), transparent 60%), radial-gradient(40rem 30rem at 0% 100%, rgba(91,118,186,.35), transparent 60%), linear-gradient(160deg, #050F2B 0%, #0B2158 100%)',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '0.50rem',
          sm: '1rem',
          lg: '1.5rem',
          xl: '1.5rem',
        },
      },
      spacing: {
        'section': '4rem',
      },
      borderRadius: {
        sm: '0.375rem',
        DEFAULT: '0.5rem',
        md: '0.625rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
        gov: '0.5rem',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(14,21,41,.05)',
        DEFAULT: '0 1px 3px 0 rgba(14,21,41,.07), 0 1px 2px -1px rgba(14,21,41,.05)',
        md: '0 4px 14px -4px rgba(14,21,41,.10), 0 2px 4px -2px rgba(14,21,41,.05)',
        lg: '0 12px 32px -10px rgba(14,21,41,.16), 0 4px 8px -4px rgba(14,21,41,.06)',
        xl: '0 20px 48px -14px rgba(14,21,41,.22), 0 6px 12px -6px rgba(14,21,41,.08)',
        '2xl': '0 32px 64px -20px rgba(14,21,41,.30)',
        card: '0 1px 2px rgba(14,21,41,.04), 0 8px 24px -12px rgba(14,21,41,.12)',
        glow: '0 10px 30px -8px rgba(233,120,14,.55)',
        'glow-eu': '0 10px 30px -8px rgba(23,54,138,.55)',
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
        rise: {
          from: { opacity: 0, transform: "translateY(10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        ticker: "ticker 40s linear infinite",
        'fade-in': "fadeIn 0.4s ease-out",
        rise: "rise 0.6s cubic-bezier(.2,.7,.2,1) both",
      }
    },
  },
  plugins: [],
}
