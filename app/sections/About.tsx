import { profile } from '@/app/data/profile'
import Container from '@/app/components/Container'
import SectionHeading from '@/app/components/SectionHeading'

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-zinc-800/50">
      <Container>
        <SectionHeading>About</SectionHeading>
        {profile.bio && (
          <p className="text-zinc-300 text-base leading-relaxed max-w-2xl">
            {profile.bio}
          </p>
        )}
        {profile.location && (
          <p className="text-zinc-500 text-sm font-mono mt-4">{profile.location}</p>
        )}
      </Container>
    </section>
  )
}
