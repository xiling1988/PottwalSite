import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-montserrat)', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
        poppins: ['var(--font-poppins)', 'sans-serif'],
        bebas: ['var(--font-bebas-neue)', 'sans-serif'],
        'bebas-neue': ['var(--font-bebas-neue)', 'sans-serif'],
        'cascadia-mono': ['Cascadia Mono', 'monospace'],
        'archivo-black': ['Archivo Black', 'sans-serif'],
        'changa-one': ['Changa One', 'sans-serif'],
        'museo-moderno': ['var(--font-museo-moderno)', 'sans-serif'],
      },
      textShadow: {
        'outline-navy':
          '3px 3px 0 #001F3F, -3px 3px 0 #001F3F, 3px -3px 0 #001F3F, -3px -3px 0 #001F3F',
        'outline-white':
          '3px 3px 0 #ffffff, -3px 3px 0 #ffffff, 3px -3px 0 #ffffff, -3px -3px 0 #ffffff',
      },
      backgroundImage: {
        poligrid: "url('/img/poligrid.svg')",
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    function ({
      addUtilities,
    }: {
      addUtilities: (
        utilities: Record<string, any>,
        variants?: string[]
      ) => void
    }) {
      addUtilities(
        {
          '.text-outline-navy': {
            '-webkit-text-fill-color': 'transparent',
            '-webkit-text-stroke': '3px #001F3F',
            'paint-order': 'fill stroke',
            // color: '#ffffff',
            // '-webkit-text-stroke': '4px #001F3F',
            // 'paint-order': 'stroke fill',
            // 'text-shadow':
            //   '3px 3px 0 #001F3F, -3px 3px 0 #001F3F, 3px -3px 0 #001F3F, -3px -3px 0 #001F3F',
          },
          '.text-outline-white': {
            color: '#001F3F',
            '-webkit-text-stroke': '6px #ffffff',
            'paint-order': 'stroke fill',
            'text-shadow': '0 0 20px rgba(0,0,0,0.5)',
          },
          '.text-outline-transparent': {
            '-webkit-text-fill-color': 'transparent',
            '-webkit-text-stroke': '2px #ffffff',
            'paint-order': 'fill stroke',
          },
          '.text-solid-bold': {
            color: '#ffffff',
            'text-shadow': '4px 4px 10px rgba(0,0,0,0.8)',
          },
        },
        ['responsive']
      )
    },
  ],
}

export default config
