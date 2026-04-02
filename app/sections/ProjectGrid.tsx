import { getProjects } from '@/app/data/projects'
import Container from '@/app/components/Container'
import SectionHeading from '@/app/components/SectionHeading'
import ProjectCard from '@/app/components/ProjectCard'

export default function ProjectGrid() {
  const projects = getProjects()

  return (
    <section id="projects" className="py-20 border-t border-zinc-800/50">
      <Container>
        <SectionHeading>Selected Projects</SectionHeading>
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map(project => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-zinc-500 text-sm">No projects found.</p>
        )}
      </Container>
    </section>
  )
}
