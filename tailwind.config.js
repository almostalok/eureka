/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5645d4',
          pressed: '#4534b3',
          deep: '#3a2a99',
        },
        navy: {
          DEFAULT: '#0a1530',
          deep: '#070f24',
          mid: '#1a2a52',
        },
        tint: {
          peach: '#ffe8d4',
          rose: '#fde0ec',
          mint: '#d9f3e1',
          lavender: '#e6e0f5',
          sky: '#dcecfa',
          yellow: '#fef7d6',
          'yellow-bold': '#f9e79f',
          cream: '#f8f5e8',
          gray: '#f0eeec',
        },
        canvas: '#ffffff',
        surface: {
          DEFAULT: '#f6f5f4',
          soft: '#fafaf9',
        },
        hairline: {
          DEFAULT: '#e5e3df',
          soft: '#ede9e4',
          strong: '#c8c4be',
        },
        ink: {
          DEFAULT: '#1a1a1a',
          deep: '#000000',
        },
        charcoal: '#37352f',
        slate: '#5d5b54',
        steel: '#787671',
      },
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        xxl: '20px',
        xxxl: '24px',
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        mockup: 'rgba(15, 15, 15, 0.2) 0px 24px 48px -8px',
        card: 'rgba(15, 15, 15, 0.08) 0px 4px 12px 0px',
        subtle: 'rgba(15, 15, 15, 0.04) 0px 1px 2px 0px',
      },
    },
  },
  plugins: [],
}




