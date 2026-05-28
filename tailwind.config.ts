import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#023298',
        'primary-dark': '#01247a',
        'primary-light': '#0340c0',
        dark: '#0A0A0A',
        light: '#F8F9FC',
        muted: '#6B7280',
        border: '#E5E7EB',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      maxWidth: {
        '8xl': '90.625rem',
      },
      boxShadow: {
        'primary': '0 4px 24px rgba(2, 50, 152, 0.25)',
        'primary-lg': '0 8px 40px rgba(2, 50, 152, 0.35)',
        'card': '0 2px 16px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 32px rgba(0, 0, 0, 0.14)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #023298 0%, #0340c0 100%)',
        'gradient-dark': 'linear-gradient(135deg, #0A0A0A 0%, #111827 100%)',
      },
    },
  },
  plugins: [],
}

export default config
