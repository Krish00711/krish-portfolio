/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--bg-elevated)',
        tint: 'var(--bg-tint)',
        ink: 'var(--ink)',
        secondary: 'var(--ink-secondary)',
        muted: 'var(--ink-muted)',
        amber: 'var(--amber)',
        steel: 'var(--steel)',
        rule: 'var(--rule)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        editorial: '1280px',
      },
    },
  },
  plugins: [],
}
