import { profile } from '@/app/data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-stone-300 mt-24">
      <div className="max-w-4xl mx-auto px-6 py-8 flex items-center justify-between text-sm text-stone-500">
        <span className="font-mono">{profile.name}</span>
        <div className="flex gap-6">
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-700 transition-colors"
            >
              GitHub
            </a>
          )}
          {profile.links.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-700 transition-colors"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
