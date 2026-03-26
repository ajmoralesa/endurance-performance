import { defineConfig } from 'unocss'

export default defineConfig({
  shortcuts: {
    'insep-bg-navy': 'bg-[#2C2F65]',
    'insep-bg-gold': 'bg-[#C59F69]',
    'insep-bg-red': 'bg-[#C5243D]',
  },
  theme: {
    colors: {
      insep: {
        navy: '#2C2F65',
        gold: '#C59F69',
        red: '#C5243D',
        'gold-light': '#E1CA88',
        'gold-pale': '#F9E9CA',
        'gold-muted': '#EDD89F',
        'gold-dark': '#B38D52',
        'gold-warm': '#D6BD7B',
      },
    },
  },
})
