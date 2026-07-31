import { projects, skills } from './data.js'

function Header() {
  return (
    <header className="header">
      <nav className="nav" aria-label="Primary">
        <a className="ink" href="#work">work</a>
        <a className="ink" href="#about">about</a>
        <a className="ink" href="#contact">say&nbsp;hello</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="section hero">
      <div className="hero-tex" aria-hidden="true" />
      <div className="hero-tex-2" aria-hidden="true" />
      <div className="hero-tex-3" aria-hidden="true" />

      <div className="hero-inner">
        <p className="hero-kicker">
          Full-stack developer — building the whole thing, front to back.
        </p>

        <h1 className="hero-title">
          <span className="line-1">Nahyan</span>
          <br />
          <span className="line-2">
            Sharv
            <span className="tittle-i">
              i<span className="tittle-dot" aria-hidden="true" />
            </span>
            n
            <svg
              className="hero-underline"
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 14 C 60 4, 120 22, 180 11 S 280 6, 298 14"
                fill="none"
                stroke="#d98c5f"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <div className="hero-lede-row">
          <hr className="hero-lede-rule" />
          <p className="hero-lede">
            I build web and mobile products end to end — the interface people
            touch and the systems humming behind it. Currently taking on{' '}
            <em>selective freelance &amp; full-time work.</em>
          </p>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about rule-top">
      <div className="about-grid">
        <span className="eyebrow">(01) &nbsp;A little about me</span>
        <div className="about-body">
          <p className="about-lead">
            I like the messy middle of software — where a rough idea turns into
            something people actually use, and every layer has to agree with the
            next.
          </p>
          <div className="about-cols">
            <p>
              Most days I'm somewhere between a <strong>React / Next.js</strong>{' '}
              front end and a <strong>Node</strong> service, wiring up payments,
              shaping a Postgres schema, or shipping the same feature to{' '}
              <strong>React Native</strong>. I care about the small stuff —
              loading states, empty states, the copy on a button.
            </p>
            <p>
              Away from the keyboard I'm usually chasing good coffee, reading
              more than I finish, and slowly convincing myself to fix my sleep
              schedule. I work best with people who sweat the details as much as
              I do.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function WorkRow({ p }) {
  return (
    <a className="work-row" href={p.href}>
      <div className="work-num">{p.num}</div>
      <div className="work-body">
        <h3 className="work-name">{p.title}</h3>
        <p className="work-note">{p.note}</p>
        <div className="work-stack">
          {p.stack.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="work-meta">
        <span className="work-year">{p.year}</span>
        <span className="work-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </a>
  )
}

function Work() {
  return (
    <section id="work" className="section work rule-top">
      <div className="work-head">
        <h2 className="work-title">Selected work</h2>
        <span className="eyebrow">(02) &nbsp;Four things I'm proud of</span>
      </div>
      {projects.map((p) => (
        <WorkRow p={p} key={p.num} />
      ))}
    </section>
  )
}

function Skills() {
  return (
    <section className="section skills rule-top">
      <div className="skills-grid">
        <span className="eyebrow">(03) &nbsp;What I reach for</span>
        <p className="skills-list">
          {skills.map((name, i) => (
            <span key={name}>
              <span className="skill">{name}</span>
              {i < skills.length - 1 && <span className="skill-sep"> · </span>}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="section footer rule-top">
      <span className="eyebrow">(04) &nbsp;Let's talk</span>
      <h2 className="footer-title">
        Got something worth <em>building?</em>
      </h2>
      <div className="footer-contact">
        <a className="footer-email" href="mailto:hello@nahyan.in">
          hello@nahyan.in
        </a>
        <div className="footer-links">
          <a href="#">GitHub&nbsp;↗</a>
          <a href="#">LinkedIn&nbsp;↗</a>
          <a href="#">Read.cv&nbsp;↗</a>
        </div>
      </div>
      <div className="footer-meta">
        <span>© 2026 Nahyan Sharvin</span>
        <span>Based remotely · UTC+5:30 · open to relocation</span>
        <span>Built by hand, not by template.</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="page">
      <div className="grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
      </main>
      <Footer />
    </div>
  )
}
