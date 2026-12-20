import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-anuphan)', 'system-ui', 'sans-serif'] },
      colors: {
        ink: '#09090B',
        brand: { DEFAULT: '#C8102E', deep: '#8E0B21', soft: '#FDECEF' },
        mist: '#F6F4F3',
      },
      boxShadow: {
        lift: '0 18px 40px -18px rgba(142,11,33,.35)',
        glow: '0 0 60px -10px rgba(200,16,46,.55)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      animation: { float: 'float 7s ease-in-out infinite' },
    },
  },
  plugins: [],
};
export default config;
