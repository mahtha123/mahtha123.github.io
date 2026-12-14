import { BriefcaseBusiness, CodeXml, Mail } from 'lucide-react'
import { Section } from '../components/Section'
import { photos, profile } from '../content/portfolio'

export function Personal() {
  return (
    <>
      <Section id="beyond-coding" title="Beyond Coding">
        <div className="photo-grid">
          {photos.map((photo) => (
            <figure className="panel photo-card" key={photo.title}>
              <img src={photo.image} alt={photo.alt} width={660} height={550} loading="lazy" decoding="async" />
              <figcaption>
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <Section id="contact" title="Let's Connect">
        <p className="contact-intro">Get in touch about Java backend roles or to talk about a project.</p>
        <ul className="contact-links" role="list">
          <li><a className="button button-outline" href={`mailto:${profile.email}`}><Mail size={19} aria-hidden="true" />{profile.email}</a></li>
          <li><a className="button button-outline" href={profile.linkedin}><BriefcaseBusiness size={19} aria-hidden="true" />LinkedIn</a></li>
          <li><a className="button button-outline" href={profile.github}><CodeXml size={19} aria-hidden="true" />GitHub</a></li>
        </ul>
      </Section>
    </>
  )
}
