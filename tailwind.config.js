/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#00f0ff',
          cyan: '#00ffff',
          purple: '#8b5cf6',
          pink: '#ff00ff',
        },
        cyber: {
          dark: '#0a0e27',
          darker: '#050714',
          blue: '#1a1f3a',
          light: '#1e2749',
        }
      },
      fontFamily: {
        futura: ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 240, 255, 0.5)',
        'neon-sm': '0 0 10px rgba(0, 240, 255, 0.3)',
        'neon-purple': '0 0 20px rgba(139, 92, 246, 0.5)',
      },
      animation: {
        'pulse-neon': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 240, 255, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.8), 0 0 30px rgba(0, 240, 255, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}

