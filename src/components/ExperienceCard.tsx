import type { Experience } from '../content/portfolio'
import { Tags } from './Tags'

export function ExperienceCard({ role }: { role: Experience }) {
  return (
    <article className="panel experience-card">
      <div className="entry-header">
        <div>
          <h3>{role.title}</h3>
          <p className="entry-company">
            {role.employer}{role.client && <span> · Client: {role.client}</span>}
            <span> · {role.location}</span>
          </p>
        </div>
        <p className="date">{role.dates}</p>
      </div>
      <ul className="highlights">
        {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
      </ul>
      <Tags items={role.technologies} />
    </article>
  )
}
