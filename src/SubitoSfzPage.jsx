import './SubitoSfzPage.css'
import subitoLogo from './assets/subitosfz-logo.svg'

function SubitoSfzPage() {
  return (
    <main className="subito-page">
      <header>
        <a className="back-link" href="/">
          ← skelterjohn.me
        </a>
      </header>
      <div className="subito-scroll">
        <article className="subito">
          <div className="subito-hero">
            <img className="subito-logo" src={subitoLogo} alt="Subito sfz logo" />
            <div>
              <h1>Subito sfz</h1>
              <p className="subito-tagline">
                A low-friction tool for building SFZ instruments: record
                samples from your mic, trim and organize them, and write out
                playable <code>.sfz</code> + audio files.
              </p>
            </div>
          </div>

          <section>
            <h2>What it does</h2>
            <p>
              Sampled instruments are built from a lot of individual
              recordings — the same note played different ways, at different
              dynamics, several times each. Subito sfz keeps that whole set
              organized as you record it and exports it straight into the{' '}
              <a
                href="https://sfzformat.com"
                target="_blank"
                rel="noreferrer"
              >
                SFZ format
              </a>
              , so the result loads in any SFZ-compatible sampler.
            </p>
          </section>

          <section>
            <h2>How it works</h2>
            <ul className="subito-features">
              <li>
                <strong>Note × articulation × velocity grid.</strong> The
                instrument is modeled as a grid, not a flat sample list, so
                it's always clear what's recorded and what's still missing.
              </li>
              <li>
                <strong>Round robin built in.</strong> Record several takes
                of the same cell and Subito sfz wires up the alternation
                automatically, so a repeated note doesn't sound
                machine-gunned.
              </li>
              <li>
                <strong>Non-destructive trimming.</strong> Dead air before
                and after a take is marked, not re-encoded — nothing about
                the original recording is thrown away.
              </li>
              <li>
                <strong>Loudness-aware.</strong> Round-robin takes are kept
                consistent with each other automatically; matching loudness
                across notes or dynamics is a deliberate, user-triggered
                action, since that variation is often the instrument's real
                character.
              </li>
              <li>
                <strong>Keyswitching for articulations</strong> (normal,
                pizzicato, harmonics, …) is set up for you and written out as
                standard SFZ opcodes.
              </li>
            </ul>
          </section>

          <section>
            <h2>Status</h2>
            <p>
              Subito sfz is in active development. It's an Electron + React
              desktop app with a Rust sidecar doing the audio processing —
              open source under the MIT license.
            </p>
            <a
              className="subito-source"
              href="https://github.com/skelterjohn/subitosfz"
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

export default SubitoSfzPage
