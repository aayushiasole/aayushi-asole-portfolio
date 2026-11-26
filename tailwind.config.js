/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        softwhite: '#FFFFFF',
        burgundy: {
          DEFAULT: '#702F3B',
          dark: '#57222C',
          light: '#8E4351',
          tint: '#F4ECEE'
        },
        rose: {
          muted: '#C9A6A6',
          soft: '#DFC7C7'
        },
        champagne: {
          DEFAULT: '#E8DCCB',
          light: '#F2EAE0',
          dark: '#D6C5AE'
        },
        charcoal: {
          DEFAULT: '#252525',
          soft: '#3D3A38'
        },
        taupe: {
          DEFAULT: '#887C74',
          light: '#A89E96',
          dark: '#635952'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 4px 24px -4px rgba(37, 37, 37, 0.05), 0 1px 3px rgba(37, 37, 37, 0.03)',
        'editorial-hover': '0 14px 34px -6px rgba(112, 47, 59, 0.11), 0 4px 12px rgba(37, 37, 37, 0.04)',
      },
      borderRadius: {
        'pin': '1.125rem',
      }
    },
  },
  plugins: [],
};
