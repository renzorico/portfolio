import Link from 'next/link'
import { profile } from '@/app/data/profile'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-zinc-100 font-semibold hover:text-sky-400 transition-colors"
        >
          {profile.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm text-zinc-400">
          <a href="#projects" className="hover:text-zinc-100 transition-colors">
            Projects
          </a>
          <a href="#about" className="hover:text-zinc-100 transition-colors">
            About
          </a>
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-100 transition-colors"
            >
              GitHub ↗
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
