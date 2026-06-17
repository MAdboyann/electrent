/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0F2D5C',
          dark:    '#091F40',
          mid:     '#1E4A8C',
          light:   '#2E6AC8',
        },
      },
      fontFamily: {
        inter:  ['Inter', 'sans-serif'],
        sans:   ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        'card-lg': '20px',
      },
      boxShadow: {
        glass:       '0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.95)',
        'glass-hover':'0 12px 28px rgba(0,0,0,0.11)',
        card:        '0 2px 8px rgba(0,0,0,0.05)',
      },
      backdropBlur: {
        glass: '20px',
      },
      backdropSaturate: {
        glass: '180%',
      },
    },
  },
  plugins: [],
}
