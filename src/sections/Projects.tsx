import { CodeXml, Terminal } from 'lucide-react'
import { Section } from '../components/Section'
import { Tags } from '../components/Tags'
import { projects } from '../content/portfolio'

export function Projects() {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="project-list">
        {projects.map((project) => (
          <article className="panel project-card" key={project.repository}>
            <span className="project-icon"><Terminal size={25} aria-hidden="true" /></span>
            <div className="project-copy">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <Tags items={project.technologies} />
            </div>
            <a className="button button-outline" href={project.repository} aria-label={`View on GitHub: ${project.name}`}>
              <CodeXml size={18} aria-hidden="true" />
              View on GitHub
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}
