/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111214',
        ink2: '#1A1C1F',
        card: '#202226',
        silver: '#A7A9AC',
        gold: '#B89550',
        txt: '#F5F5F5',
        mute: '#A5A7AA',
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      borderColor: { line: 'rgba(255,255,255,0.10)' },
    },
  },
  plugins: [],
};
