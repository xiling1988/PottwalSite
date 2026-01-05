import '../../styles/globals.css'
import AOSInit from './AOSInit'

export const metadata = {
  title: 'Pottwal Solutions',
  description: 'Pottwal Solutions: Tailored Web Solutions for Your Business',
  icons: {
    icon: '/img/pottwal_logo.png',
  },
}

export const viewport = {
  width: 'device-width',
  height: 'device-height',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body>
        <AOSInit />
        {children}
      </body>
    </html>
  )
}
