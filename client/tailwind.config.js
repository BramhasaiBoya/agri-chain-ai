/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Command center palette
        neon: {
          teal:   '#00e5cc',
          blue:   '#00b4d8',
          cyan:   '#22d3ee',
          green:  '#00ff88',
          amber:  '#ffbe0b',
          red:    '#ff3a5c',
          purple: '#bf5af2',
          orange: '#ff6b35',
        },
        hud: {
          bg:      '#060b14',
          panel:   '#0a1628',
          card:    '#0d1b2a',
          surface: '#112240',
          border:  '#1b3a5c',
          hover:   '#163355',
          muted:   '#1e3a5f',
        },
        primary: {
          400: '#2dd4bf',
          500: '#00e5cc',
          600: '#0d9488',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        '3xs': ['0.6rem', { lineHeight: '0.875rem' }],
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        'neon':       '0 0 10px rgba(0,229,204,0.3), 0 0 30px rgba(0,229,204,0.1)',
        'neon-md':    '0 0 15px rgba(0,229,204,0.4), 0 0 45px rgba(0,229,204,0.15)',
        'neon-lg':    '0 0 25px rgba(0,229,204,0.5), 0 0 60px rgba(0,229,204,0.2)',
        'neon-blue':  '0 0 15px rgba(0,180,216,0.4)',
        'neon-red':   '0 0 15px rgba(255,58,92,0.4)',
        'neon-amber': '0 0 15px rgba(255,190,11,0.4)',
        'neon-purple':'0 0 15px rgba(191,90,242,0.4)',
        'panel':      '0 4px 20px rgba(0,0,0,0.5)',
        'inner':      'inset 0 1px 0 0 rgba(0,229,204,0.05)',
      },
      animation: {
        'fade-in':      'fadeIn 0.4s ease-out',
        'fade-in-up':   'fadeInUp 0.5s ease-out',
        'slide-left':   'slideLeft 0.4s ease-out',
        'pulse-neon':   'pulseNeon 3s ease-in-out infinite',
        'scan-line':    'scanLine 4s linear infinite',
        'flicker':      'flicker 0.15s ease-in-out',
        'glow-pulse':   'glowPulse 2s ease-in-out infinite',
        'float':        'float 6s ease-in-out infinite',
        'border-flow':  'borderFlow 3s linear infinite',
      },
      keyframes: {
        fadeIn:     { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeInUp:   { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideLeft:  { '0%': { opacity: '0', transform: 'translateX(20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        pulseNeon:  { '0%,100%': { boxShadow: '0 0 10px rgba(0,229,204,0.2)' }, '50%': { boxShadow: '0 0 25px rgba(0,229,204,0.5)' } },
        scanLine:   { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100%)' } },
        flicker:    { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.8' } },
        glowPulse:  { '0%,100%': { opacity: '0.5' }, '50%': { opacity: '1' } },
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        borderFlow: { '0%': { borderColor: 'rgba(0,229,204,0.2)' }, '50%': { borderColor: 'rgba(0,229,204,0.6)' }, '100%': { borderColor: 'rgba(0,229,204,0.2)' } },
      },
    },
  },
  plugins: [],
}
