/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#0f172a', // very dark blue
          800: '#172554', // deep blue
          700: '#1e3a8a', // dark blue
          600: '#1e40af', // darker blue
          500: '#1d4ed8', // dark blue (primary)
          400: '#2563eb', // medium blue
          300: '#3b82f6', // lighter blue
          200: '#60a5fa', // light blue
          100: '#93c5fd', // very light blue
          50: '#dbeafe',  // palest blue
        },
        accent: {
          orange: '#f97316', // orange-500
          green: '#10b981',  // emerald-500
          purple: '#8b5cf6', // violet-500
        },
        neutral: {
          900: '#0f172a', // slate-900
          800: '#1e293b', // slate-800
          700: '#334155', // slate-700
          600: '#475569', // slate-600
          500: '#64748b', // slate-500
          400: '#94a3b8', // slate-400
          300: '#cbd5e1', // slate-300
          200: '#e2e8f0', // slate-200
          100: '#f1f5f9', // slate-100
          50: '#f8fafc',  // slate-50
        },
        success: '#10b981', // emerald-500
        warning: '#f59e0b', // amber-500
        error: '#ef4444',   // red-500
        info: '#3b82f6',    // blue-500
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },

      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07)',
        'soft-lg': '0 10px 40px -15px rgba(0, 0, 0, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
