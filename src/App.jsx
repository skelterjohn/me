import './App.css'
import guitarLogo from './assets/guitar-logo.png'
import njgoLogo from './assets/njgo-logo.png'
import relilyLogo from './assets/relily-logo.svg'
import subitoLogo from './assets/subitosfz-logo.svg'
import tronimoesLogo from './assets/tronimoes-logo.png'
import bluebridgeLogo from './assets/bluebridge-logo.svg'
import primusLogo from './assets/primus-logo.png'
import youtubeLogo from './assets/youtube-logo.svg'

const projects = [
  {
    name: 'guitar.skelterjohn.me',
    description:
      'Classical guitar scores: original compositions, arrangements, and transcriptions. Free PDFs.',
    href: 'https://guitar.skelterjohn.me',
    logo: guitarLogo,
  },
  {
    name: 'NJGO',
    description:
      'The New Jersey Guitar Orchestra (NJGO) is a classical guitar ensemble rehearsing at Kean University in Union, NJ. Meet the performers, find events, and learn how to join.',
    href: 'https://njgo.org',
    logo: njgoLogo,
  },
  {
    name: 'bluebridge',
    description: 'Upload and annotate your guitar scores.',
    href: 'https://bluebridge.skelterjohn.me',
    logo: bluebridgeLogo,
  },
  {
    name: 'relily',
    description:
      'A fast feedback loop for editing LilyPond files: watch, rebuild to SVG, and live-refresh a browser view.',
    href: '/relily/',
    logo: relilyLogo,
  },
  {
    name: 'Subito SFZ',
    description:
      'A low-friction tool for creating SFZ instruments: record samples, trim/select, and write out .sfz + audio files.',
    href: '/subitosfz/',
    logo: subitoLogo,
  },
  {
    name: 'Tronimoes',
    description: 'A chicken-foot dominoes variant, playable online.',
    href: 'https://tronimoes.com',
    repo: 'https://github.com/skelterjohn/tronimoes',
    logo: tronimoesLogo,
  },
  {
    name: 'Primus',
    description:
      "An MMO where you control your companions with Python code, and they help you fight. Built as a way for kids to learn Python and AI programming.",
    href: 'https://primus-game.com',
    repo: 'https://github.com/skelterjohn/primus',
    logo: primusLogo,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@skelterjohn',
    logo: youtubeLogo,
    videos: ['VG2HcP8iLjM', 'Gbnjhe-nD18'],
  },
]

function CardGraphic({ project }) {
  if (project.logo) {
    return (
      <img
        className="card-graphic"
        src={project.logo}
        alt={`${project.name} logo`}
      />
    )
  }
  return (
    <div className="card-graphic" aria-hidden="true">
      TBD
    </div>
  )
}

function App() {
  return (
    <main>
      <header>
        <h1>skelterjohn.me</h1>
      </header>
      <div className="cards-scroll">
        <div className="cards">
          {projects.map((project) => {
            const internal = project.href.startsWith('/')
            if (project.repo) {
              return (
                <div key={project.name} className="card">
                  <a
                    className="card-link-overlay"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={project.name}
                  />
                  <CardGraphic project={project} />
                  <div className="card-body">
                    <h2>{project.name}</h2>
                    <p>{project.description}</p>
                    <a
                      className="card-source"
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source →
                    </a>
                  </div>
                </div>
              )
            }
            if (project.videos) {
              return (
                <div key={project.name} className="card">
                  <CardGraphic project={project} />
                  <div className="card-body">
                    <h2>
                      <a href={project.href} target="_blank" rel="noreferrer">
                        {project.name}
                      </a>
                    </h2>
                    {project.description && <p>{project.description}</p>}
                  </div>
                  <div className="card-thumbs">
                    {project.videos.map((id) => (
                      <a
                        key={id}
                        href={`https://www.youtube.com/watch?v=${id}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          className="card-thumb"
                          src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`}
                          alt="YouTube video thumbnail"
                          loading="lazy"
                        />
                      </a>
                    ))}
                    <span className="card-more">&lt;more&gt;</span>
                  </div>
                </div>
              )
            }
            return (
              <a
                key={project.name}
                className="card"
                href={project.href}
                {...(internal
                  ? {}
                  : { target: '_blank', rel: 'noreferrer' })}
              >
                <CardGraphic project={project} />
                <div className="card-body">
                  <h2>{project.name}</h2>
                  <p>{project.description}</p>
                </div>
              </a>
            )
          })}
        </div>
      </div>
      <footer>
        John Asmuth —{' '}
        <a href="mailto:jasmuth@gmail.com">jasmuth@gmail.com</a>
      </footer>
    </main>
  )
}

export default App
