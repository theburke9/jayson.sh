import en from '@locales/en'
import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: en.site.title,
  description: en.site.description
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={en.site.lang}>
      <body>{children}</body>
    </html>
  )
}
