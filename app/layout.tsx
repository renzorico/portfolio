import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './styles/globals.css'

export const metadata: Metadata = {
  title: 'Renzo Rico',
  description: 'Data Scientist, London',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-[#080808] antialiased min-h-screen">
        {children}
      </body>
    </html>
  )
}
