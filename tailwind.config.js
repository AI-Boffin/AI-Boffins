/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        boffin: {
          void: '#04151e',
          deep: '#06202d',
          harbour: '#092e3f',
          sailor: '#0f445c',
          slate: '#165470',
          tangerine: '#ff8449',
          'tangerine-hover': '#ff9a68',
          'tangerine-deep': '#b8430e',
          'tangerine-ink': '#082533',
          mint: '#2be39b',
          cyan: '#22d3ee',
          muted: '#c8dce5',
        },
        primary: {
          DEFAULT: '#ff8449',
          foreground: '#082533',
        },
        accent: {
          DEFAULT: '#2be39b',
          foreground: '#04151e',
        },
        background: '#06202d',
        foreground: '#ffffff',
        secondary: {
          DEFAULT: '#092e3f',
          foreground: '#ffffff',
        },
        muted: {
          DEFAULT: '#0f445c',
          foreground: '#c8dce5',
        },
        border: 'rgba(255, 255, 255, 0.14)',
        input: 'rgba(255, 255, 255, 0.18)',
        ring: '#ff8449',
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        montserrat: ['var(--font-space-grotesk)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-space-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'boffin-orange': '4px 4px 0px #ff8449',
        'boffin-orange-lg': '6px 6px 0px #ff8449',
        'boffin-mint': '4px 4px 0px #2be39b',
        'boffin-mint-lg': '6px 6px 0px #2be39b',
        'boffin-cyan': '4px 4px 0px #22d3ee',
        'glow-mint': '0 0 32px -6px rgba(43, 227, 155, 0.35)',
        'glow-orange': '0 0 32px -6px rgba(255, 132, 73, 0.35)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 1px)',
        sm: '0px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 6s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'bubble': 'bubble 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(400%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        bubble: {
          '0%, 100%': { transform: 'translateY(0px)', opacity: '0.5' },
          '50%': { transform: 'translateY(-5px)', opacity: '1' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
