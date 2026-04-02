import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { profile } from '@/app/data/profile'
import './styles/globals.css'

export const metadata: Metadata = {
  title: {
    template: `%s — ${profile.name}`,
    default: profile.name || 'Portfolio',
  },
  description: profile.tagline || undefined,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-zinc-950 text-zinc-100 antialiased min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
