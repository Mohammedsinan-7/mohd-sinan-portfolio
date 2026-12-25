import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Github, Linkedin, Mail, Phone,
  MapPin, Menu, X, Code2, Database, ShieldCheck, Container, Workflow,
  GraduationCap, BriefcaseBusiness, ExternalLink, FileText, Check
} from 'lucide-react'

const profile = {
  name: 'Mohammed Sinan',
  role: 'Python Backend Developer',
  email: 'sinan974414@gmail.com',
  phoneDisplay: '+971 56 350 8882',
  phoneLink: '+971563508882',
  location: 'Al Ain, Abu Dhabi, UAE',
  linkedin: 'https://www.linkedin.com/in/mohammed-sinan-231980298',
  github: 'https://github.com/Mohammedsinan-7',
}

const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'JavaScript', 'HTML', 'CSS'], icon: Code2 },
  { group: 'Backend & APIs', items: ['Django', 'Django REST Framework', 'FastAPI', 'REST API Design', 'SQLAlchemy', 'Django ORM'], icon: Workflow },
  { group: 'Databases & Cache', items: ['PostgreSQL', 'MySQL', 'Redis', 'Database Design', 'SQL Query Optimization'], icon: Database },
  { group: 'Security & Processing', items: ['JWT', 'OAuth', 'OTP Verification', 'RBAC', 'Celery', 'Async Tasks'], icon: ShieldCheck },
  { group: 'DevOps & Tools', items: ['Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Postman', 'Swagger'], icon: Container },
]

const projects = [
  {
    number: '01', name: 'FairRide', type: 'Fleet & Ride Platform',
    description: 'A multi-tier ride-hailing platform supporting Admin, Fleet Owner, Driver and Passenger workflows with role-based access.',
    stack: ['FastAPI', 'MySQL', 'SQLAlchemy', 'Redis', 'JWT'],
    points: [
      'Implemented role-based JWT authentication and OTP verification.',
      'Developed fleet and driver modules covering document verification, vehicle onboarding, wallet and earnings management.',
      'Supported automated driver dispatch, push notifications and pricing rules based on surge, distance and wait time.',
    ],
  },
  {
    number: '02', name: 'MeFriend Events', type: 'Event Booking Platform',
    description: 'An event booking platform where users can register for events, book tickets and review their booking history.',
    stack: ['Django', 'DRF', 'MySQL', 'Celery', 'Django Templates'],
    points: [
      'Built backend features for event registration, ticket booking and booking history.',
      'Developed an admin panel to manage events, tickets, registrations and user data.',
      'Exposed REST APIs to connect frontend and backend services.',
    ],
  },
  {
    number: '03', name: 'Quotation Management System', type: 'QMS',
    description: 'A workflow platform automating RFQ-to-quotation processes between retailers and wholesalers.',
    stack: ['FastAPI', 'MySQL', 'SQLAlchemy', 'JWT', 'OTP'],
    points: [
      'Worked on quotation engine, order and invoice modules, and real-time notifications.',
      'Secured REST APIs with OTP and JWT authentication.',
      'Implemented role-based access for Admin, Retailer and Wholesaler roles.',
    ],
  },
  {
    number: '04', name: 'Redmine CRM Integration', type: 'CRM & External System Integration',
    description: 'A Redmine-integrated backend for centralized project tracking and issue management in CRM workflows.',
    stack: ['Django', 'DRF', 'Redis', 'JWT'],
    points: [
      'Built JWT authentication and session management.',
      'Developed REST APIs to manage Redmine projects, issues, statuses, priorities and users.',
      'Connected external project-management workflows with CRM functionality.',
    ],
  },
  {
    number: '05', name: 'Solver Wrapper Platform', type: 'Async Execution & Management API',
    description: 'A containerized Django & Celery backend for orchestrating external engineering solver executables with per-case file pipelines, access control and audit reporting.',
    stack: ['Django', 'DRF', 'MySQL', 'Celery', 'Redis', 'Docker'],
    points: [
      'Built async solver execution using Celery tasks and Redis distributed locks to prevent concurrent collisions per solver.',
      'Implemented headless subprocess management with timeout handling, automated stdin prompts, structured error logging and execution-time tracking.',
      'Developed REST APIs for solver and frame CRUD, master input libraries, user manuals, case lifecycle (execute, save, complete, compare) and output bookmarks.',
      'Added role-based solver/manual permissions, scheduled Celery Beat cleanup of unsaved cases, and combined solver/user audit logs with Excel (openpyxl) export.',
    ],
  },
  {
    number: '06', name: 'EnerVue', type: 'Real-Time Mobile App · Jun – Aug 2024',
    description: 'A Flutter-based Android app integrating real-time energy data via Socket.IO and Firebase Auth for appliance monitoring, anomaly detection and cost insights.',
    stack: ['Flutter', 'Firebase Auth', 'Socket.IO', 'NILM', 'Android'],
    points: [
      'Implemented Firebase Auth email/password login with loading states and error handling.',
      'Built a live Socket.IO dashboard tracking active/inactive appliances, consumption metrics and weekly usage charts.',
      'Added per-appliance anomaly detection, push notification alerts for usage thresholds and weekly anomaly charts.',
      'Integrated regional-rate cost estimation, report generation and customizable UI themes.',
    ],
    screenshots: [
      { src: '/projects/enervue/dashboard.jpg', alt: 'EnerVue live consumption dashboard', caption: 'Live Consumption Dashboard' },
      { src: '/projects/enervue/appliance-details.jpg', alt: 'EnerVue appliance consumption details', caption: 'Appliance Stats & Weekly Chart' },
      { src: '/projects/enervue/anomaly-alerts.jpg', alt: 'EnerVue anomaly detection alerts', caption: 'Real-Time Anomaly Alerts' },
      { src: '/projects/enervue/weekly-anomalies.jpg', alt: 'EnerVue weekly anomaly chart', caption: 'Weekly Anomaly Detections' },
    ],
    links: [
      { label: 'Flutter Repo', url: 'https://github.com/Mohammedsinan-7/EnervueFlutter' },
      { label: 'NILM Repo', url: 'https://github.com/Mohammedsinan-7/EnervueNILM' },
    ],
  },
]

const experience = [
  'Develop and maintain backend applications and RESTful APIs using Django, DRF and FastAPI.',
  'Implement JWT authentication, OTP verification and role-based access control (RBAC).',
  'Design relational database models with MySQL and PostgreSQL, and optimize SQL queries.',
  'Integrate Redis caching and Celery asynchronous task processing.',
  'Document and test APIs using Swagger and Postman; use Docker and GitHub Actions in build and CI/CD workflows.',
  'Collaborate in Agile sprints, participate in code reviews and maintain technical documentation.',
]

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const nav = ['Projects', 'Experience', 'Skills', 'Education', 'Contact']
  const closeMenu = () => setMenuOpen(false)
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 4)

  useEffect(() => {
    if (!lightbox) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') {
        setLightbox(prev => prev && ({ ...prev, index: (prev.index + 1) % prev.items.length }))
      }
      if (e.key === 'ArrowLeft') {
        setLightbox(prev => prev && ({ ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightbox])

  return (
    <div className="min-h-screen bg-[#080b12] text-slate-100">
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}><span>MOHAMMED SINAN</span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="/Mohammed_Sinan_CV.pdf" download onClick={closeMenu}>Download CV <ArrowDown size={14}/></a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot"/> PYTHON BACKEND DEVELOPER</div>
            <h1>Hi, I'm<br/><span className="gradient-text">Mohammed Sinan</span></h1>
            <p className="hero-lead">A Python Backend Developer focused on building secure REST APIs, practical business platforms and scalable backend services.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-secondary" href="/Mohammed_Sinan_CV.pdf" download><FileText size={16}/> Download CV</a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15}/> {profile.location}</span>
              <a href={`mailto:${profile.email}`}><Mail size={15}/> {profile.email}</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Backend developer technology illustration">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="code-card">
              <div className="code-top"><span/><span/><span/><small>backend.py</small></div>
              <div className="code-lines">
                <p><i>01</i> <b className="code-purple">class</b> <b className="code-blue">BackendDeveloper</b>:</p>
                <p><i>02</i> &nbsp;&nbsp;skills = [</p>
                <p><i>03</i> &nbsp;&nbsp;&nbsp;&nbsp;<em>"Python"</em>,</p>
                <p><i>04</i> &nbsp;&nbsp;&nbsp;&nbsp;<em>"Django"</em>,</p>
                <p><i>05</i> &nbsp;&nbsp;&nbsp;&nbsp;<em>"FastAPI"</em>,</p>
                <p><i>06</i> &nbsp;&nbsp;&nbsp;&nbsp;<em>"PostgreSQL"</em></p>
                <p><i>07</i> &nbsp;&nbsp;]</p>
                <p><i>08</i> </p>
                <p><i>09</i> <b className="code-purple">def</b> <b className="code-blue">build</b>(self):</p>
                <p><i>10</i> &nbsp;&nbsp;<b className="code-purple">return</b> <em>"Useful software."</em></p>
              </div>
              <div className="code-status"><span className="pulse-dot"/> Ready to build <span>●●●</span></div>
            </div>
            <div className="floating-chip chip-python">Python</div>
            <div className="floating-chip chip-api">REST APIs</div>
            <div className="floating-chip chip-db">PostgreSQL</div>
          </div>
          <a className="scroll-cue" href="#projects">SCROLL TO EXPLORE <ArrowDown size={14}/></a>
        </section>

        <section id="projects" className="section-wrap section-block">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects I've worked on" text="A selection of backend platforms and integrations I've contributed to."/>
          <div className="projects-grid">
            {visibleProjects.map(project => <article className="project-card" key={project.number}>
              <div className="project-card-top"><span className="project-number">{project.number} / {String(projects.length).padStart(2, '0')}</span><span className="project-symbol"><Code2 size={19}/></span></div>
              <span className="project-type">{project.type}</span>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-points">{project.points.map(point => <li key={point}>{point}</li>)}</ul>
              {project.screenshots && (
                <div className="project-shots" aria-label={`${project.name} screenshots`}>
                  {project.screenshots.map((shot, idx) => (
                    <button
                      type="button"
                      key={shot.src}
                      className="shot-thumb"
                      onClick={() => setLightbox({ items: project.screenshots, index: idx, title: project.name })}
                      aria-label={`View ${shot.caption}`}
                    >
                      <img src={shot.src} alt={shot.alt} loading="lazy"/>
                    </button>
                  ))}
                </div>
              )}
              <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              {project.links && (
                <div className="project-links">
                  {project.links.map(link => (
                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                      <Github size={13}/> {link.label} <ArrowUpRight size={13}/>
                    </a>
                  ))}
                </div>
              )}
            </article>)}
          </div>
          {projects.length > 4 && (
            <div className="projects-more">
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setShowAllProjects(prev => !prev)}
                aria-expanded={showAllProjects}
              >
                {showAllProjects ? 'Show less' : `Show more (${projects.length - 4})`}
                <ArrowDown size={15} className={showAllProjects ? 'is-rotated' : ''}/>
              </button>
            </div>
          )}
        </section>

        <section id="experience" className="section-wrap section-block">
          <SectionHeading eyebrow="PROFESSIONAL JOURNEY" title="Experience" text="Backend development experience focused on APIs, data and application workflows."/>
          <div className="experience-card">
            <div className="experience-rail"><span className="rail-dot"/></div>
            <div className="experience-main">
              <div className="experience-heading">
                <div><span className="eyebrow">AUGUST 2025 — DECEMBER 2026</span><h3>Python Backend Developer</h3><p>Aufait Technologies</p></div>
                <span className="work-icon"><BriefcaseBusiness size={21}/></span>
              </div>
              <ul className="experience-list">{experience.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap section-block">
          <SectionHeading eyebrow="MY TOOLKIT" title="Technical skills" text="Technologies and practices used across my backend development work."/>
          <div className="skills-grid">
            {skills.map(({group, items, icon: Icon}) => <div className="skill-card" key={group}>
              <div className="skill-title"><span><Icon size={18}/></span><h3>{group}</h3></div>
              <div className="tag-list">{items.map(item => <span key={item}>{item}</span>)}</div>
            </div>)}
          </div>
        </section>

        <section id="education" className="section-wrap section-block">
          <SectionHeading eyebrow="ACADEMIC BACKGROUND" title="Education & training"/>
          <div className="education-grid">
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={22}/></div>
              <span className="eyebrow">NOV 2021 — JUN 2025</span>
              <h3>Bachelor of Technology</h3>
              <p className="education-subtitle">Computer Science and Engineering</p>
              <p>MEA Engineering College, Perinthalmanna, Kerala</p>
              <div className="education-foot"><span>APJ Abdul Kalam Technological University</span><strong>CGPA 7.45</strong></div>
            </article>
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={22}/></div>
              <span className="eyebrow">JUL 2019 — MAR 2021</span>
              <h3>Higher Secondary — Science</h3>
              <p className="education-subtitle">PTM Higher Secondary School, Kerala</p>
              <div className="education-foot"><span>Class XII</span><strong>92%</strong></div>
            </article>
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={22}/></div>
              <span className="eyebrow">JUN 2018 — MAR 2019</span>
              <h3>Class X</h3>
              <p className="education-subtitle">PTM Higher Secondary School, Kerala</p>
              <div className="education-foot"><span>Kerala State Education Board</span><strong>98%</strong></div>
            </article>
            <article className="education-card training-card">
              <div className="education-icon"><FileText size={22}/></div>
              <span className="eyebrow">MAY 2023</span>
              <h3>Machine Learning Training</h3>
              <p className="education-subtitle">5-Day Program · ICFOSS, Trivandrum</p>
            </article>
          </div>
        </section>

        <section className="cv-band section-wrap" id="cv">
          <div><span className="eyebrow">WANT THE DETAILS?</span><h2>Take a closer look at my experience.</h2><p>Download my CV for a summary of my skills, experience and projects.</p></div>
          <a className="button button-primary" href="/Mohammed_Sinan_CV.pdf" download>Download CV <ArrowDown size={16}/></a>
        </section>

        <section id="contact" className="section-wrap section-block contact-section">
          <SectionHeading eyebrow="GET IN TOUCH" title="Let's connect" text="Have an opportunity or a project in mind? Feel free to reach out."/>
          <div className="contact-grid">
            <a className="contact-card" href={`mailto:${profile.email}`}><span><Mail size={20}/></span><small>EMAIL</small><strong>{profile.email}</strong><ArrowUpRight className="contact-arrow" size={17}/></a>
            <a className="contact-card" href={`tel:${profile.phoneLink}`}><span><Phone size={20}/></span><small>PHONE</small><strong>{profile.phoneDisplay}</strong><ArrowUpRight className="contact-arrow" size={17}/></a>
            <a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={20}/></span><small>LINKEDIN</small><strong>mohammed-sinan-231980298</strong><ArrowUpRight className="contact-arrow" size={17}/></a>
            {profile.github && <a className="contact-card" href={profile.github} target="_blank" rel="noreferrer"><span><Github size={20}/></span><small>GITHUB</small><strong>Mohammedsinan-7</strong><ArrowUpRight className="contact-arrow" size={17}/></a>}
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a href="#home" className="brand"><span>MOHAMMED SINAN</span></a>
        <p>Designed & built with care. © {new Date().getFullYear()} Mohammed Sinan.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>

      {lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} screenshot preview`}
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox-dialog" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close preview"
              onClick={() => setLightbox(null)}
            >
              <X size={20}/>
            </button>
            <button
              type="button"
              className="lightbox-nav prev"
              aria-label="Previous screenshot"
              onClick={() => setLightbox(prev => ({ ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }))}
            >
              <ChevronLeft size={22}/>
            </button>
            <figure className="lightbox-figure">
              <img src={lightbox.items[lightbox.index].src} alt={lightbox.items[lightbox.index].alt}/>
              <figcaption>
                <strong>{lightbox.items[lightbox.index].caption}</strong>
                <span>{lightbox.index + 1} / {lightbox.items.length}</span>
              </figcaption>
            </figure>
            <button
              type="button"
              className="lightbox-nav next"
              aria-label="Next screenshot"
              onClick={() => setLightbox(prev => ({ ...prev, index: (prev.index + 1) % prev.items.length }))}
            >
              <ChevronRight size={22}/>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App