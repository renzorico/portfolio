import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export type ProjectStatus = 'live' | 'archived' | 'in-progress'

export type ProjectMeta = {
  title: string
  slug: string
  tags: string[]
  status: ProjectStatus
  summary: string
  links: {
    github: string | null
    live: string | null
    demo: string | null
  }
}

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects')

const VALID_STATUSES: ProjectStatus[] = ['live', 'archived', 'in-progress']

function parseStatus(s: unknown): ProjectStatus {
  return VALID_STATUSES.includes(s as ProjectStatus) ? (s as ProjectStatus) : 'in-progress'
}

function parseMeta(data: Record<string, unknown>, fallbackSlug: string): ProjectMeta {
  const links = (data.links ?? {}) as Record<string, unknown>
  return {
    title: typeof data.title === 'string' ? data.title : '',
    slug: typeof data.slug === 'string' ? data.slug : fallbackSlug,
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    status: parseStatus(data.status),
    summary: typeof data.summary === 'string' ? data.summary : '',
    links: {
      github: typeof links.github === 'string' ? links.github : null,
      live: typeof links.live === 'string' ? links.live : null,
      demo: typeof links.demo === 'string' ? links.demo : null,
    },
  }
}

export function getProjects(): ProjectMeta[] {
  const files = fs.readdirSync(PROJECTS_DIR).filter(f => f.endsWith('.md'))
  return files.map(file => {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf8')
    const { data } = matter(raw)
    return parseMeta(data as Record<string, unknown>, file.replace('.md', ''))
  })
}

export async function getProject(slug: string): Promise<{ meta: ProjectMeta; contentHtml: string } | null> {
  const filePath = path.join(PROJECTS_DIR, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)

  const { remark } = await import('remark')
  const { default: remarkHtml } = await import('remark-html')
  const result = await remark().use(remarkHtml).process(content)

  return {
    meta: parseMeta(data as Record<string, unknown>, slug),
    contentHtml: result.toString(),
  }
}
