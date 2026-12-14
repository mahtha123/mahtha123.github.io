import { BriefcaseBusiness, CodeXml, Download, MapPin } from 'lucide-react'
import { profile } from '../content/portfolio'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <p className="hero-availability"><span className="availability-dot" aria-hidden="true" />{profile.availability}</p>
        <p className="eyebrow">{profile.title}</p>
        <h1 id="hero-title">{profile.name}.</h1>
        <p className="hero-tagline">{profile.tagline}</p>
        <p className="hero-intro">{profile.introduction}</p>
        <p className="hero-location"><MapPin size={17} aria-hidden="true" />{profile.location}</p>
        <div className="hero-actions flex flex-wrap items-center gap-3">
          <a className="button button-primary" href={profile.resume} download>
            <Download size={18} aria-hidden="true" />
            Download Resume
          </a>
          <a className="button button-outline" href="#projects">Explore My Work</a>
          <a className="icon-link" href={profile.github} aria-label="GitHub">
            <CodeXml size={20} aria-hidden="true" />
          </a>
          <a className="icon-link" href={profile.linkedin} aria-label="LinkedIn">
            <BriefcaseBusiness size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="portrait-frame">
        <img
          src={profile.portrait}
          srcSet={`${profile.portraitSmall} 360w, ${profile.portrait} 720w`}
          sizes="(max-width: 47.99rem) 17rem, 21rem"
          alt={`Professional headshot of ${profile.name}`}
          width={720}
          height={720}
          fetchPriority="high"
        />
      </div>
    </section>
  )
}
