/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyborg: {
          black: "#050505",
          dark: "#0a0a0a",
          grey: "#1a1a1a",
          neon: "#00ff9f",
          cyan: "#00f3ff",
          purple: "#bc13fe",
          red: "#ff003c"
        }
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(circle, rgba(0, 255, 159, 0.1) 1px, transparent 1px)",
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 255, 159, 0.2), 0 0 10px rgba(0, 255, 159, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 255, 159, 0.6), 0 0 30px rgba(0, 255, 159, 0.4)' },
        }
      }
    },
  },
  plugins: [],
}
