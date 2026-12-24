import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0099a8', dark: '#0b727f', deep: '#023f4a', soft: '#ebf7f8', mint: '#eafffc' },
        sale: '#ff4d4f',
        ink: '#21242b',
        muted: '#454d59',
      },
      fontFamily: {
        sans: ['Rubik', 'Arial', 'sans-serif'],
        display: ['Unbounded', 'Rubik', 'sans-serif'],
      },
      maxWidth: { site: '1440px' },
    },
  },
} satisfies Partial<Config>
