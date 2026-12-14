import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { projects } from '../content/portfolio'

export function Projects() {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.repository} project={project} />
        ))}
      </div>
    </Section>
  )
}
