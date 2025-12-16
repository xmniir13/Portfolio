/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: '#0b0c0e',
        clay: '#f5f4f0',
        graphite: '#4b4e57',
        brand: {
          50: '#f5f4f0',
          200: '#c4c4be',
          400: '#6f7068',
          600: '#1f1f1c',
        },
      },
      backgroundImage: {
        'paper-grid':
          'linear-gradient(180deg, rgba(11,12,14,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(11,12,14,0.04) 1px, transparent 1px)',
      },
      boxShadow: {
        soft: '0 20px 40px rgba(15, 23, 42, 0.08)',
        border: '0 0 0 1px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
}

