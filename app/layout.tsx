import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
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
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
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
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
