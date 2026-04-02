import Link from 'next/link'
import type { ProjectMeta, ProjectStatus } from '@/app/data/projects'

const statusLabel: Record<ProjectStatus, string> = {
  live: 'live',
  'in-progress': 'in progress',
  archived: 'archived',
}

const statusColor: Record<ProjectStatus, string> = {
  live: 'text-emerald-400',
  'in-progress': 'text-sky-400',
  archived: 'text-zinc-500',
}

type ProjectCardProps = {
  project: ProjectMeta
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="block group">
      <article className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 h-full flex flex-col gap-4 group-hover:border-zinc-700 transition-colors">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-zinc-100 font-semibold leading-snug">
            {project.title}
          </h3>
          <span className={`text-xs font-mono shrink-0 mt-0.5 ${statusColor[project.status]}`}>
            {statusLabel[project.status]}
          </span>
        </div>

        {project.summary && (
          <p className="text-zinc-400 text-sm leading-relaxed flex-1">
            {project.summary}
          </p>
        )}

        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map(tag => (
              <span
                key={tag}
                className="text-xs font-mono bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </Link>
  )
}
