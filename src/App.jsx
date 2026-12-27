import { useState } from 'react';

const github = 'https://github.com/Arslan30000';
const linkedin = 'https://www.linkedin.com/in/muhammad-arslan-6787932b9/';
const email = 'mailto:muhammadarslan30000@gmail.com';


const projects = [
  { name: 'ChronoRift OS', stack: 'C++ · Linux · pthreads', repo: 'ChronoRift-OS', description: 'A tactical RPG where player and AI processes coordinate through shared memory on Ubuntu.' },
  { name: 'Repository Auditing Agent', stack: 'Python · GitHub Actions', repo: 'devops-repository-auditing-agent', description: 'A Python CLI that reviews public repositories and attaches a source file and line to each finding.' },
  { name: 'Socially', stack: 'Kotlin · SQLite · REST', repo: 'Socially-Android-App', description: 'A native Android social app with feeds, messaging, and offline data that syncs when connectivity returns.' },
  { name: 'FleetNav', stack: 'Python · Pathfinding', repo: 'FleetNav-Multi-Agent-Pathfinding-Engine', description: 'A routing engine that plans collision-free routes for multiple agents sharing a grid.' },
  { name: 'CoreSync Payroll API', stack: 'PHP · MySQL · REST', repo: 'CoreSync-Payroll-API', description: 'A REST backend for payroll and leave workflows, with a separate Java desktop client.' },
  { name: 'Game Library', stack: 'React · JavaScript · RAWG', repo: 'Game-Library-React-Web-App', description: 'A responsive game browser with search, detail pages, and saved favorites.' },
];

const screens = [
  { label: 'Live monitor', image: 'autopulse-monitor.png', alt: 'AutoPulse live monitor showing the speed, engine RPM, and coolant gauges in the disconnected state.' },
  { label: 'Drive recordings', image: 'autopulse-recordings.png', alt: 'AutoPulse drive history showing recorded Toyota Yaris sessions and their upload states.' },
];

function AutoPulse() {
  const [active, setActive] = useState(0);
  const screen = screens[active];

  return (
    <article className="feature autopulse">
      <div className="feature-copy">
        <p className="eyebrow">Final-year project · In development</p>
        <h3>AutoPulse AI</h3>
        <p>A Flutter app that reads vehicle data over Bluetooth OBD-II and records drives for later review.</p>
        <p>I built the live monitor and SQLite recording workflow, with Supabase backup for signed-in users. The dashboard shows when a reading is stale or the adapter is disconnected, so an old value can’t be mistaken for a live one. AI diagnostics are still a prototype.</p>
        <a className="text-link" href={github + '/autoPulse-mobile'}>View AutoPulse source <span aria-hidden="true">↗</span></a>
      </div>
      <div className="device-stage">
        <div className="screen-picker" role="group" aria-label="AutoPulse screenshots">
          {screens.map(({ label }, index) => (
            <button key={label} type="button" aria-pressed={index === active} aria-controls="autopulse-screen" onClick={() => setActive(index)}>{label}</button>
          ))}
        </div>
        <figure id="autopulse-screen" className="screen-figure">
          <a className="screen-image-link" href={'/work/' + screen.image} aria-label={'Open full-size AutoPulse screenshot: ' + screen.label}>
            <img className="phone-screen" src={'/work/' + screen.image} alt={screen.alt} width="698" height="1600" loading="lazy" decoding="async" />
          </a>
          <figcaption aria-live="polite">{screen.label} · Open image to view full size</figcaption>
        </figure>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header page-width">
        <a href="#top" className="wordmark">Muhammad Arslan</a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main" className="page-width" tabIndex={-1}>
        <section className="intro" id="top" aria-labelledby="intro-title">
          <div className="intro-copy">
            <p className="eyebrow">Software developer · Islamabad, Pakistan</p>
            <h1 id="intro-title">Muhammad<br />Arslan<span>.</span></h1>
            <div className="intro-details">
              <p>I build web apps, backend APIs, and mobile tools. I’m finishing my BS in Computer Science at FAST-NUCES in June 2027.</p>
              <div className="links">
                <a className="primary-link" href="#work">See my work <span aria-hidden="true">↓</span></a>
                <a href={github}>GitHub <span aria-hidden="true">↗</span></a>
                <a href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
          <figure className="intro-portrait">
            <img src="/work/muhammad-arslan.webp" alt="Muhammad Arslan" width="1000" height="1480" fetchPriority="high" />
          </figure>
        </section>

        <section id="work" aria-labelledby="work-title">
          <h2 className="section-heading" id="work-title">Selected work</h2>
          <AutoPulse />
          <article className="feature garilelo">
            <div className="feature-copy">
              <p className="eyebrow">Next.js · Python · PostgreSQL</p>
              <h3>GariLeloAI</h3>
              <p>A used-car search tool for Pakistan that turns plain-language requests into structured listing filters.</p>
              <p>I built the search API and automated listing collection with Python, Playwright, and GitHub Actions. Listings with no seller price needed a separate path so they wouldn’t be treated as zero-cost cars.</p>
              <a className="text-link" href={github + '/GariLeloAI'}>View GariLeloAI source <span aria-hidden="true">↗</span></a>
            </div>
            <img className="search-screen" src="/work/garilelo-search.png" loading="lazy" decoding="async" alt="GariLeloAI’s car search interface with a natural-language search field." />
          </article>

          <h3 className="archive-heading">More projects</h3>
          <ul className="project-list">
            {projects.map((project) => (
              <li key={project.repo}>
                <div>
                  <a className="project-name" href={github + '/' + project.repo}>{project.name} <span aria-hidden="true">↗</span></a>
                  <p className="stack">{project.stack}</p>
                </div>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
          <a className="text-link archive-link" href={github + '?tab=repositories'}>All repositories <span aria-hidden="true">↗</span></a>
        </section>

        <section id="experience" aria-labelledby="experience-title">
          <h2 className="section-heading" id="experience-title">Experience</h2>
          <div className="experience">
            <div><h3>Web Developer Intern</h3><p>Software Productivity Strategists · Oct–Dec 2025</p></div>
            <p>Worked with senior developers on responsive React and Next.js interfaces, reusable components, and frontend integrations.</p>
          </div>
        </section>
      </main>
      <footer id="contact" className="page-width contact">
        <h2>Get in touch</h2>
        <p>Open to remote software roles now and on-site roles in Islamabad from June 2027.</p>
        <div className="links"><a className="primary-link" href={email}>Email me <span aria-hidden="true">↗</span></a><a href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a><a href={github}>GitHub <span aria-hidden="true">↗</span></a></div>
      </footer>
    </>
  );
}
