import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Barlow_Condensed, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

const barlowCondensed = Barlow_Condensed({
  variable: '--font-barlow',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: 'STF Medellin — El Futuro del Streetwear',
  description:
    'Tienda multimarca premium de cultura urbana, prendas deportivas y accesorios en Medellín. Nike, Y/OUT, FIST, ART DIST y más.',
  keywords: 'streetwear, urbano, sneakers, medellin, colombia, nike, urban culture, deportivo',
  openGraph: {
    title: 'STF Medellin — El Futuro del Streetwear',
    description: 'Cultura urbana premium en el corazón de Medellín.',
    type: 'website',
  },
  themeColor: '#1A1A1A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${barlowCondensed.variable} bg-background`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
