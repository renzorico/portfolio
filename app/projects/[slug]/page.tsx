import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getProjects, getProject } from '@/app/data/projects'
import Container from '@/app/components/Container'

type Props = {
  params: Promise<{ slug: string }>
}

const statusLabel = {
  live: 'live',
  'in-progress': 'in progress',
  archived: 'archived',
} as const

const statusColor = {
  live: 'text-emerald-400',
  'in-progress': 'text-sky-400',
  archived: 'text-zinc-500',
} as const

export async function generateStaticParams() {
  return getProjects().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const result = await getProject(slug)
  if (!result) return {}
  return {
    title: result.meta.title,
    description: result.meta.summary || undefined,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const result = await getProject(slug)
  if (!result) notFound()

  const { meta, contentHtml } = result
  const hasLinks = meta.links.github || meta.links.live || meta.links.demo

  return (
    <div className="pt-14 pb-24">
      <Container>
        {/* Back */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1 text-sm font-mono text-zinc-500 hover:text-zinc-300 transition-colors mt-10 mb-12 block"
        >
          ← back
        </Link>

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-xs font-mono ${statusColor[meta.status]}`}>
              {statusLabel[meta.status]}
            </span>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-100 mb-4">
            {meta.title}
          </h1>
          {meta.summary && (
            <p className="text-lg text-zinc-300 leading-relaxed max-w-2xl">
              {meta.summary}
            </p>
          )}
        </header>

        {/* Tags */}
        {meta.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {meta.tags.map(tag => (
              <span
                key={tag}
                className="text-xs font-mono bg-zinc-800 text-zinc-400 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* External links */}
        {hasLinks && (
          <div className="flex gap-5 mb-12 text-sm font-mono">
            {meta.links.github && (
              <a
                href={meta.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-sky-400 transition-colors"
              >
                GitHub ↗
              </a>
            )}
            {meta.links.live && (
              <a
                href={meta.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-sky-400 transition-colors"
              >
                Live ↗
              </a>
            )}
            {meta.links.demo && (
              <a
                href={meta.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-sky-400 transition-colors"
              >
                Demo ↗
              </a>
            )}
          </div>
        )}

        {/* Divider */}
        <hr className="border-zinc-800 mb-10" />

        {/* Markdown body */}
        <div
          className="prose-content"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </Container>
    </div>
  )
}
