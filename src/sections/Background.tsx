import { GraduationCap } from 'lucide-react'
import { ExperienceCard } from '../components/ExperienceCard'
import { Section } from '../components/Section'
import { SkillGroup } from '../components/SkillGroup'
import { education, experience, profile, skills } from '../content/portfolio'

export function AboutAndExperience() {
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
              <ExperienceCard role={role} />
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}

export function SkillsAndEducation() {
  return (
    <>
      <Section id="skills" title="Technical Expertise">
        <div className="skills-grid">
          {skills.map((group) => <SkillGroup group={group} key={group.kind} />)}
        </div>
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
    </>
  )
}
