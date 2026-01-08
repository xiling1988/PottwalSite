import type { Metadata, Viewport } from 'next'
import { Montserrat, Poppins, Bebas_Neue, MuseoModerno } from 'next/font/google'
import '../../styles/globals.css'
import AOSInit from './AOSInit'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas-neue',
  display: 'swap',
})

const museoModerno = MuseoModerno({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-museo-moderno',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Pottwal Solutions',
  description: 'Pottwal Solutions: Tailored Web Solutions for Your Business',
  icons: {
    icon: '/img/pottwal_logo.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  height: 'device-height',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <body
        className={`${montserrat.variable} ${poppins.variable} ${bebasNeue.variable} ${museoModerno.variable} font-sans`}
      >
        <AOSInit />
        {children}
      </body>
    </html>
  )
}
