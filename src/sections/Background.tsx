import { GraduationCap } from 'lucide-react'
import { Section } from '../components/Section'
import { Tags } from '../components/Tags'
import { education, experience, profile, skills } from '../content/portfolio'

export function Background() {
  return (
    <>
      <Section id="about" title="About Me">
        <div className="about-copy">
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Section>
      <Section id="experience" title="Professional Experience">
        <ol className="timeline" role="list">
          {experience.map((role) => (
            <li className="timeline-entry" key={role.title}>
              <div className="entry-header">
                <div>
                  <h3>{role.title}</h3>
                  <p className="entry-company">{role.employer} <span>· {role.location}</span></p>
                </div>
                <p className="date">{role.dates}</p>
              </div>
              <ul className="highlights">
                {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="education" title="Education">
        <ul className="education-grid" role="list">
          {education.map((item) => (
            <li className="panel education-card" key={item.degree}>
              <GraduationCap className="accent" size={24} aria-hidden="true" />
              <div>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
                <p className="date">{item.dates}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="skills" title="Technical Skills">
        <div className="skills-grid">
          {skills.map((group) => (
            <div className="panel skill-card" key={group.category}>
              <h3>{group.category}</h3>
              <Tags items={group.items} />
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
