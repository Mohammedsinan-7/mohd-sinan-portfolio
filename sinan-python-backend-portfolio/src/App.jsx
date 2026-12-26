import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Github, Linkedin, Mail, Phone,
  MapPin, Menu, X, Code2, Database, ShieldCheck, Container, Workflow,
  GraduationCap, BriefcaseBusiness, FileText
} from 'lucide-react'
import { projects } from './data/projects'
import ProjectDetail from './components/ProjectDetail'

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

const experience = [
  'Develop and maintain backend applications and RESTful APIs using Django, DRF and FastAPI.',
  'Implement JWT authentication, OTP verification and role-based access control (RBAC).',
  'Design relational database models with MySQL and PostgreSQL, and optimize SQL queries.',
  'Integrate Redis caching and Celery asynchronous task processing.',
  'Document and test APIs using Swagger and Postman; use Docker and GitHub Actions in build and CI/CD workflows.',
  'Collaborate in Agile sprints, participate in code reviews and maintain technical documentation.',
]

function getProjectIdFromHash() {
  const hash = window.location.hash
  if (hash.startsWith('#project/')) {
    const id = hash.slice('#project/'.length)
    return projects.some(p => p.id === id) ? id : null
  }
  return null
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [activeProjectId, setActiveProjectId] = useState(() => getProjectIdFromHash())

  const nav = ['Projects', 'Experience', 'Skills', 'Education', 'Contact']
  const closeMenu = () => setMenuOpen(false)
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 4)

  const activeIndex = activeProjectId ? projects.findIndex(p => p.id === activeProjectId) : -1
  const activeProject = activeIndex >= 0 ? projects[activeIndex] : null
  const prevProject = activeIndex > 0 ? projects[activeIndex - 1] : null
  const nextProject = activeIndex >= 0 && activeIndex < projects.length - 1 ? projects[activeIndex + 1] : null

  useEffect(() => {
    const onHashChange = () => {
      const nextId = getProjectIdFromHash()
      setActiveProjectId(nextId)
      if (nextId) window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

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

  const openProject = (id) => {
    setActiveProjectId(id)
    window.location.hash = `#project/${id}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const backToProjects = () => {
    setActiveProjectId(null)
    window.location.hash = '#projects'
    setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    }, 30)
  }

  const handleNavClick = (sectionId) => {
    closeMenu()
    if (activeProjectId) {
      setActiveProjectId(null)
      window.location.hash = `#${sectionId}`
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 30)
    }
  }

  return (
    <div className="min-h-screen bg-[#080b12] text-slate-100">
      <header className="site-header">
        <a href="#home" className="brand" onClick={() => handleNavClick('home')}><span>MOHAMMED SINAN</span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => handleNavClick(item.toLowerCase())}>
              {item}
            </a>
          ))}
          <a className="nav-cta" href="/Mohammed_Sinan_CV.pdf" download onClick={closeMenu}>Download CV <ArrowDown size={14}/></a>
        </nav>
      </header>

      <main>
        {activeProject ? (
          <ProjectDetail
            project={activeProject}
            totalCount={projects.length}
            prevProject={prevProject}
            nextProject={nextProject}
            onBack={backToProjects}
            onSelectProject={openProject}
            onOpenLightbox={setLightbox}
          />
        ) : (
          <>
            <section id="home" className="hero section-wrap">
              <div className="hero-copy">
                <div className="hero-intro">
                  <div className="hero-avatar">
                    <img src="/profile.jpg" alt={profile.name}/>
                  </div>
                  <div className="availability"><span className="pulse-dot"/> PYTHON BACKEND DEVELOPER</div>
                </div>
                <h1>Hi, I'm<br/><span className="gradient-text">Mohammed Sinan</span></h1>
                <p className="hero-lead">A Python Backend Developer focused on building secure REST APIs, practical business platforms and scalable backend services.</p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
                  <a className="button button-secondary" href="/Mohammed_Sinan_CV.pdf" download><FileText size={16}/> Download CV</a>
                </div>
                <div className="hero-meta">
                  <span><MapPin size={15}/> {profile.location}</span>
                  <a href={`mailto:${profile.email}`}><Mail size={15}/> {profile.email}</a>
                  {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={15}/> github.com/Mohammedsinan-7</a>}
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
              <SectionHeading
                eyebrow="SELECTED WORK"
                title="Projects I've worked on"
                text="Click any project to view the full overview, requirements, architecture and tech breakdown."
              />
              <div className="projects-grid">
                {visibleProjects.map(project => (
                  <article className="project-card project-card-summary" key={project.id}>
                    <div className="project-card-top">
                      <span className="project-number">{project.number} / {String(projects.length).padStart(2, '0')}</span>
                      <span className="project-symbol"><Code2 size={19}/></span>
                    </div>
                    <span className="project-type">{project.type}</span>
                    <h3>
                      <button type="button" className="project-title-btn" onClick={() => openProject(project.id)}>
                        {project.name}
                      </button>
                    </h3>
                    <p className="project-description">{project.description}</p>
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
                    <div className="project-card-footer">
                      <button type="button" className="project-detail-cta" onClick={() => openProject(project.id)}>
                        View details <ArrowRight size={15}/>
                      </button>
                      {project.links && project.links.length > 0 && (
                        <a
                          className="project-repo-link"
                          href={project.links[0].url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                        >
                          <Github size={14}/> Source <ArrowUpRight size={13}/>
                        </a>
                      )}
                    </div>
                  </article>
                ))}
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
                {skills.map(({group, items, icon: Icon}) => (
                  <div className="skill-card" key={group}>
                    <div className="skill-title"><span><Icon size={18}/></span><h3>{group}</h3></div>
                    <div className="tag-list">{items.map(item => <span key={item}>{item}</span>)}</div>
                  </div>
                ))}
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
          </>
        )}
      </main>

      <footer className="footer section-wrap">
        <a href="#home" className="brand" onClick={() => handleNavClick('home')}><span>MOHAMMED SINAN</span></a>
        <p>Designed & built with care. © {new Date().getFullYear()} Mohammed Sinan.</p>
        <a href="#home" className="back-top" onClick={() => activeProjectId ? handleNavClick('home') : undefined}>BACK TO TOP ↑</a>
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
