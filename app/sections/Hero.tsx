import { profile } from '@/app/data/profile'

export default function Hero() {
  return (
    <section className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-sm font-mono text-zinc-400 mb-3">
          {[profile.title, profile.location].filter(Boolean).join(' · ')}
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-zinc-100 mb-5">
          {profile.name}
        </h1>
        {profile.tagline && (
          <p className="text-xl text-zinc-300 max-w-2xl leading-relaxed mb-8">
            {profile.tagline}
          </p>
        )}
        <div className="flex gap-5 text-sm font-mono">
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-sky-400 transition-colors"
            >
              GitHub ↗
            </a>
          )}
          {profile.links.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-sky-400 transition-colors"
            >
              LinkedIn ↗
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
