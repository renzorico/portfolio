import Link from 'next/link'
import { profile } from '@/app/data/profile'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-300 bg-stone-50/90 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-stone-900 font-semibold hover:text-amber-800 transition-colors"
        >
          {profile.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm text-stone-500">
          <a href="#projects" className="hover:text-stone-800 transition-colors">
            Projects
          </a>
          <a href="#about" className="hover:text-stone-800 transition-colors">
            About
          </a>
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-800 transition-colors"
            >
              GitHub ↗
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
