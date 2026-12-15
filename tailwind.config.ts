import type { Config } from 'tailwindcss';

// The game's own palette (AnotadorTruco app/globals.css): the walnut table of the Noche theme,
// and the kraft paper of the Papel theme for the one light section. Kept in sync by hand,
// since this is a separate Next.js project.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fondo: '#211812',
        mesa: '#2c2119',
        veta: '#45362b',
        texto: '#f2e6cf',
        apagado: '#a89580',
        acento: '#e9a23b',
        palo: '#ead5ab',
        cabeza: '#c43d2b',
        papel: {
          fondo: '#e9dcc1',
          mesa: '#f4ebd8',
          veta: '#cdb994',
          texto: '#2a2018',
          apagado: '#6f5e49',
          acento: '#2f5d4a',
        },
      },
      fontFamily: {
        display: ['var(--font-young)', 'Georgia', 'serif'],
        sans: ['var(--font-instrument)', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
