/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      colors: {
        bg: '#ffffff',
        fg: '#000000',
        muted: '#949494',
        divider: '#cacaca',
        surface: '#171717',
        gray: '#434343',
      },
      fontSize: {
        'hero': ['clamp(4rem, 8vw, 8.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '500' }],
        'heading-xl': ['clamp(3.5rem, 7vw, 7.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '500' }],
        'heading-lg': ['clamp(2.75rem, 5vw, 5.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '500' }],
        'heading': ['clamp(1.75rem, 3vw, 3.25rem)', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '500' }],
        'body': ['clamp(1rem, 1.25vw, 1.35rem)', { lineHeight: '1.7', fontWeight: '400' }],
        'label': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.02em', fontWeight: '500' }],
        'small': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.03em', fontWeight: '500' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '46': '11.5rem',
        '50': '12.5rem',
      },
      borderRadius: {
        'image': '0.75rem',
      },
      transitionDuration: {
        'fast': '180ms',
        'base': '300ms',
        'slow': '500ms',
        'section': '700ms',
      },
      transitionTimingFunction: {
        'standard': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
