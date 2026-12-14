import { ChevronDown, CodeXml, Globe, Terminal } from 'lucide-react'
import type { Project } from '../content/portfolio'
import { Tags } from './Tags'

export function ProjectCard({ project }: { project: Project }) {
  const { name, description, technologies, architecture, decisions, repository, demo, preview } = project

  return (
    <article className="panel project-card">
      {preview?.kind === 'screenshot' && (
        <div className="project-media">
          <img src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} loading="lazy" decoding="async" />
        </div>
      )}
      {preview?.kind === 'terminal' && (
        <figure className="project-media terminal-preview">
          <figcaption><Terminal size={16} aria-hidden="true" />{preview.caption}</figcaption>
          <pre>{preview.lines.join('\n')}</pre>
        </figure>
      )}
      <div className="project-copy">
        <h3>{name}</h3>
        <p>{description}</p>
        <Tags items={technologies} />
        <details className="project-details">
          <summary>Case Study <ChevronDown size={17} aria-hidden="true" /></summary>
          <dl>
            <div>
              <dt>Architecture</dt>
              <dd>{architecture}</dd>
            </div>
            <div>
              <dt>Engineering decisions</dt>
              <dd><ul className="highlights">{decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul></dd>
            </div>
          </dl>
        </details>
        <div className="project-actions">
          <a className="button button-outline" href={repository} aria-label={`Source Code for ${name}`}>
            <CodeXml size={18} aria-hidden="true" />Source Code
          </a>
          {demo && <a className="button button-outline" href={demo} aria-label={`Live demo of ${name}`}>
            <Globe size={18} aria-hidden="true" />Live demo
          </a>}
        </div>
      </div>
    </article>
  )
}
