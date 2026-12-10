import './App.css'

const projects = [
  {
    name: 'guitar.skelterjohn.me',
    description:
      'Classical guitar scores: original compositions, arrangements, and transcriptions. Free PDFs.',
    href: 'https://guitar.skelterjohn.me',
  },
  {
    name: 'NJGO',
    description:
      'The New Jersey Guitar Orchestra (NJGO) is a classical guitar ensemble rehearsing at Kean University in Union, NJ. Meet the performers, find events, and learn how to join.',
    href: 'https://njgo.org',
  },
  {
    name: 'bluebridge',
    description: 'Upload and annotate your guitar scores.',
    href: 'https://bluebridge.skelterjohn.me',
  },
  {
    name: 'relily',
    description:
      'A fast feedback loop for editing LilyPond files: watch, rebuild to SVG, and live-refresh a browser view.',
    href: 'https://github.com/skelterjohn/relily',
  },
  {
    name: 'Subito SFZ',
    description:
      'A low-friction tool for creating SFZ instruments: record samples, trim/select, and write out .sfz + audio files.',
    href: 'https://github.com/skelterjohn/subitosfz',
  },
  {
    name: 'Tronimoes',
    description: 'A chicken-foot dominoes variant, playable online.',
    href: 'https://tronimoes.com',
    repo: 'https://github.com/skelterjohn/tronimoes',
  },
  {
    name: 'Primus',
    description:
      "An MMO where you control your companions with Python code, and they help you fight. Built as a way for kids to learn Python and AI programming.",
    href: 'https://primus-game.com',
    repo: 'https://github.com/skelterjohn/primus',
  },
]

function App() {
  return (
    <main>
      <h1>skelterjohn.me</h1>
      <div className="cards">
        {projects.map((project) =>
          project.repo ? (
            <div key={project.name} className="card">
              <div className="card-graphic" aria-hidden="true">
                TBD
              </div>
              <div className="card-body">
                <h2>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.name}
                  </a>
                </h2>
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
          ) : (
            <a
              key={project.name}
              className="card"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="card-graphic" aria-hidden="true">
                TBD
              </div>
              <div className="card-body">
                <h2>{project.name}</h2>
                <p>{project.description}</p>
              </div>
            </a>
          ),
        )}
      </div>
    </main>
  )
}

export default App
