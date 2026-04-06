import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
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
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="antialiased min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
        {children}
      </body>
    </html>
  )
}
