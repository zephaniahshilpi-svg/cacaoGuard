/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        'cacao-green': '#2D5016',
        'soil-brown': '#8B4513',
        'parchment': '#F5E6D3',
        'forest-green': '#1B4D3E',
        'charcoal': '#1A1A1A',
        'slate-gray': '#4A5568',
      },
      fontFamily: {
        'bricolage': ['BricolageGrotesque_800ExtraBold'],
        'manrope-semibold': ['Manrope_600SemiBold'],
        'manrope': ['Manrope_400Regular'],
      },
      spacing: {
        '24': '24px',
        '32': '32px',
        '64': '64px',
      },
    },
  },
  plugins: [],
};
