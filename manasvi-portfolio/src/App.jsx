import { useEffect, useState } from 'react'
import { profile, stats, skills, education, projects, internships, certifications } from './data.js'
import { Github, Linkedin, Mail, Phone, Award, Menu } from './icons.jsx'

const links = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['education', 'Education'],
  ['projects', 'Projects'], ['internships', 'Internships'], ['contact', 'Contact'],
]
const newTab = { target: '_blank', rel: 'noreferrer' }

// Fades elements in as they scroll into view
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observer.unobserve(e.target)
        }
      }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled || open ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#home" className="logo">Portfolio<span>.</span></a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <Menu open={open} />
        </button>
        <nav className={open ? 'open' : ''}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} {...newTab} aria-label="GitHub"><Github /></a>
      <a href={profile.linkedin} {...newTab} aria-label="LinkedIn"><Linkedin /></a>
      <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
    </div>
  )
}

function Section({ id, eyebrow, title, accent, subtitle, alt, children }) {
  return (
    <section id={id} className={alt ? 'section alt' : 'section'}>
      <div className="section-head reveal">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title} {accent && <span>{accent}</span>}</h2>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}

export default function App() {
  useReveal()

  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="hero">
          <div className="hero-inner">
            <div className="hero-text">
              <p className="hello">Hello, It's Me</p>
              <h1>{profile.firstName}<br />{profile.lastName}</h1>
              <h3>And I'm an <span>{profile.role}</span></h3>
              <p className="intro">{profile.intro}</p>
              <div className="hero-actions">
                <a className="btn-primary" href={profile.cv} {...newTab}>View / Download CV ↗</a>
                <Socials />
              </div>
            </div>
            <div className="hero-photo">
              <img src={profile.photo} alt={profile.name} />
              <div className="badge"><i /> Open to opportunities</div>
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="Get to know" title="About" accent="Me">
          <div className="about">
            <p className="reveal">{profile.about}</p>
            <div className="stats">
              {stats.map((s) => (
                <div className="reveal" key={s.label}>
                  <div className="card stat"><strong>{s.value}</strong><span>{s.label}</span></div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" alt eyebrow="What I know" title="My" accent="Skills"
          subtitle="A snapshot of the languages, tools, and concepts I work with.">
          <div className="grid two">
            {skills.map((group) => (
              <div className="reveal" key={group.title}>
                <div className="card skill">
                  <h4>{group.title}</h4>
                  <div className="chips">{group.items.map((i) => <span key={i}>{i}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Academics" title="My" accent="Education">
          <div className="timeline">
            {education.map((e) => (
              <div className="timeline-item reveal" key={e.title}>
                <h4>{e.title}</h4>
                <p>{e.place}</p>
                <p className="years">{e.years}</p>
                <p className="score">{e.score}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" alt eyebrow="My work" title="My" accent="Projects"
          subtitle="A couple of projects I've built and learned a lot from.">
          <div className="grid two">
            {projects.map((p) => (
              <div className="reveal" key={p.title}>
                <article className="card project">
                  <div className="project-banner"><span>{p.icon}</span></div>
                  <div className="project-body">
                    <h4>{p.title}</h4>
                    <p>{p.description}</p>
                    <div className="chips small">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                    <div className="project-links">
                      <a className="btn-outline" href={p.github} {...newTab}>GitHub ↗</a>
                      {p.demo && <a className="btn-outline" href={p.demo} {...newTab}>Live Demo ↗</a>}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </Section>

        <Section id="internships" eyebrow="Experience" title="My" accent="Internships">
          <div className="grid two">
            {internships.map((i) => (
              <div className="reveal" key={i.title}>
                <div className="card internship">
                  <h4>{i.title}</h4>
                  <p>{i.org}</p>
                  <div className="internship-foot">
                    <span className="duration">{i.duration}</span>
                    <a className="btn-outline" href={i.certificate} {...newTab}>View Certificate ↗</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="certifications" alt eyebrow="Achievements" title="Certifications">
          <div className="certs">
            {certifications.map((c) => (
              <div className="reveal" key={c.name}>
                <div className="card cert">
                  <i><Award /></i>
                  <span>{c.name}</span>
                  <a className="btn-outline" href={c.link} {...newTab}>View Certificate ↗</a>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact" accent="Me"
          subtitle="Have an opportunity, a question, or just want to connect? Reach out below.">
          <div className="contacts">
            {[
              [<Phone />, 'Phone', profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`],
              [<Mail />, 'Email', profile.email, `mailto:${profile.email}`],
              [<Github />, 'GitHub', profile.githubName, profile.github],
              [<Linkedin />, 'LinkedIn', profile.linkedinName, profile.linkedin],
            ].map(([icon, label, value, href]) => (
              <div className="reveal" key={label}>
                <a className="card contact" href={href} {...(href.startsWith('http') ? newTab : {})}>
                  <i>{icon}</i>
                  <h5>{label}</h5>
                  <span>{value}</span>
                </a>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <footer>
        <div className="footer-inner">
          <a href="#home" className="logo">Portfolio<span>.</span></a>
          <p>© {new Date().getFullYear()} {profile.name}. Built with React.</p>
          <Socials />
        </div>
      </footer>
    </>
  )
}
