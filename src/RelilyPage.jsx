import './RelilyPage.css'
import relilyLogo from './assets/relily-logo.svg'

function RelilyPage() {
  return (
    <main className="relily-page">
      <header>
        <a className="back-link" href="/">
          ← skelterjohn.me
        </a>
      </header>
      <div className="relily-scroll">
        <article className="relily">
          <div className="relily-hero">
            <img className="relily-logo" src={relilyLogo} alt="relily logo" />
            <div>
              <h1>relily</h1>
              <p className="relily-tagline">
                A fast feedback loop for editing LilyPond files: watch one or
                more <code>.ly</code> files, rebuild to SVG on change, and
                live-refresh a browser view. Click a note to jump to its spot
                in the source.
              </p>
              <a
                className="relily-get"
                href="https://github.com/skelterjohn/relily/releases"
                target="_blank"
                rel="noreferrer"
              >
                Get relily →
              </a>
            </div>
          </div>

          <section>
            <h2>What it does</h2>
            <p>
              Editing{' '}
              <a href="https://lilypond.org/" target="_blank" rel="noreferrer">
                LilyPond
              </a>{' '}
              with any editor (including an AI assistant)
              usually means switching apps to see the result: save, alt-tab
              to a notation viewer, wait, look, alt-tab back. relily removes
              that context switch — it's not an editor and not a{' '}
              <a href="https://frescobaldi.org" target="_blank" rel="noreferrer">
                Frescobaldi
              </a>{' '}
              replacement, just the render-and-refresh loop, so you can keep
              editing with whatever tool you already use.
            </p>
          </section>

          <section>
            <h2>How it works</h2>
            <ul className="relily-features">
              <li>
                <strong>Watch and rebuild.</strong> One or more{' '}
                <code>.ly</code> files are watched on disk; a change triggers
                a rebuild to SVG via the local <code>lilypond</code> binary.
              </li>
              <li>
                <strong>Live-refresh, no manual reload.</strong> A websocket
                push updates every open browser tab as soon as a rebuild
                finishes.
              </li>
              <li>
                <strong>One page, many tabs.</strong> Each watched file gets
                its own closable tab, so an ensemble's parts and full score
                can all stay open together.
              </li>
              <li>
                <strong>Click-to-source.</strong> LilyPond's point-and-click
                output is rewritten into a <code>vscode://</code> link, so
                clicking a note in the rendered score jumps straight to that
                line/column in VS Code.
              </li>
              <li>
                <strong>Switch LilyPond versions on the fly.</strong> Pick
                which installed LilyPond version runs the build, without
                restarting — useful since an older score sometimes only
                builds cleanly on an older release.
              </li>
            </ul>
          </section>

          <section>
            <h2>Status</h2>
            <p>
              relily is an early skeleton, built as a Go + Wails desktop app
              with a React frontend — open source under the MIT license.
              Windows builds are signed under a free SignPath.io certificate
              for open source projects.
            </p>
            <a
              className="relily-source"
              href="https://github.com/skelterjohn/relily"
              target="_blank"
              rel="noreferrer"
            >
              View source on GitHub →
            </a>
          </section>
        </article>
      </div>
      <footer>
        John Asmuth —{' '}
        <a href="mailto:jasmuth@gmail.com">jasmuth@gmail.com</a>
      </footer>
    </main>
  )
}

export default RelilyPage
