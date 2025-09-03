/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sentient-blue': '#0066FF',
        'sentient-dark': '#1a1a2e',
        'sentient-purple': '#6c5ce7',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #0066FF' },
          '100%': { boxShadow: '0 0 20px #0066FF, 0 0 30px #0066FF' },
        },
      },
    },
  },
  plugins: [],
}