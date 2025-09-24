import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 13% 15%)',
        text: 'hsl(220 10% 95%)',
        accent: 'hsl(180 70% 45%)',
        primary: 'hsl(240 80% 50%)',
        surface: 'hsl(220 13% 20%)',
      },
      borderRadius: {
        lg: '16px',
        md: '8px',
        sm: '4px',
      },
      spacing: {
        lg: '32px',
        md: '16px',
        sm: '8px',
        xs: '4px',
      },
      fontSize: {
        display: ['text-5xl', { fontWeight: 'bold' }],
        headline: ['text-2xl', { fontWeight: 'semibold' }],
        body: ['text-base', { fontWeight: 'normal' }],
        caption: ['text-sm', { fontWeight: 'medium' }],
      },
      boxShadow: {
        modal: '0 8px 32px hsla(0,0%,0%,0.3)',
        cardHover: '0 6px 15px hsla(0,0%,0%,0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config

