import { Navigation } from './components/Navigation'
import { profile } from './content/portfolio'
import { Background } from './sections/Background'
import { Hero } from './sections/Hero'
import { Personal } from './sections/Personal'
import { Projects } from './sections/Projects'

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main className="shell" id="main-content" tabIndex={-1}>
        <Hero />
        <Background />
        <Projects />
        <Personal />
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <small>© {new Date().getFullYear()} {profile.name}</small>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  )
}
