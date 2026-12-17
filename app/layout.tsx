import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { ScrollToTop } from '@/components/scroll-to-top'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://rassoulbuilding.com'),
  title: 'Rassoul Building | Promoteur immobilier de référence à Dakar, Sénégal',
  description:
    'Depuis 2001, Rassoul Building signe des résidences d’exception à Dakar (Mermoz, Ouest Foire VDN, VDN 3) : promotion immobilière, partenariat foncier, second œuvre, gestion et syndic.',
  applicationName: 'Rassoul Building',
  openGraph: {
    title: 'Rassoul Building | Immobilier d’exception & résidences à Dakar, Sénégal',
    description:
      'Des résidences haut de gamme au Sénégal, pensées pour habiter avec exigence aujourd’hui et bâtir un patrimoine durable pour demain.',
    url: 'https://rassoulbuilding.com',
    siteName: 'Rassoul Building',
    locale: 'fr_SN',
    type: 'website',
    images: ['/images/realisation-salon.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  colorScheme: 'light',
  themeColor: '#21140d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <ScrollToTop />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
