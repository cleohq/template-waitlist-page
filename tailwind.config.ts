import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Semantic theme tokens — every component uses these instead of
      // raw palette utilities. Re-theme the whole app by editing the
      // CSS variables in app/globals.css, never by sweeping class names.
      colors: {
        brand: 'var(--brand)',
        'brand-strong': 'var(--brand-strong)',
        'on-brand': 'var(--on-brand)',
        surface: 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        'ink-faint': 'var(--ink-faint)',
        line: 'var(--line)',
      },
      borderRadius: {
        brand: 'var(--radius)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
