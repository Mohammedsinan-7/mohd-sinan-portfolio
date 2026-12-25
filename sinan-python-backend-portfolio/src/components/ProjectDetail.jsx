import {
  ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2,
  Github, Layers, Sparkles, Target, Wrench
} from 'lucide-react'

function ProjectDetail({ project, totalCount, prevProject, nextProject, onBack, onSelectProject, onOpenLightbox }) {
  const { details } = project

  return (
    <article className="project-detail section-wrap">
      <div className="detail-topbar">
        <button type="button" className="detail-back" onClick={onBack}>
          <ArrowLeft size={16}/> Back to projects
        </button>
        <span className="project-number">{project.number} / {String(totalCount).padStart(2, '0')}</span>
      </div>

      <header className="detail-hero">
        <div className="detail-eyebrow-row">
          <span className="eyebrow">{project.type}</span>
          {project.period && <span className="detail-period">{project.period}</span>}
        </div>
        <h1>{project.name}</h1>
        <p className="detail-subtitle">{details.subtitle}</p>
        <div className="tag-list detail-tags">
          {project.stack.map(tag => <span key={tag}>{tag}</span>)}
        </div>
        {project.links && project.links.length > 0 && (
          <div className="detail-actions">
            {project.links.map(link => (
              <a key={link.url} className="button button-secondary" href={link.url} target="_blank" rel="noreferrer">
                <Github size={16}/> {link.label} <ArrowUpRight size={15}/>
              </a>
            ))}
          </div>
        )}
      </header>

      {project.screenshots && project.screenshots.length > 0 && (
        <section className="detail-section">
          <div className="detail-section-title">
            <span className="eyebrow">SCREENSHOTS</span>
            <h2>App Preview</h2>
          </div>
          <div className="detail-gallery">
            {project.screenshots.map((shot, idx) => (
              <button
                type="button"
                key={shot.src}
                className="detail-shot"
                onClick={() => onOpenLightbox({ items: project.screenshots, index: idx, title: project.name })}
              >
                <img src={shot.src} alt={shot.alt} loading="lazy"/>
                <span>{shot.caption}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="detail-section">
        <div className="detail-card">
          <div className="detail-card-head">
            <span className="detail-icon"><Sparkles size={18}/></span>
            <h2>Overview</h2>
          </div>
          <p className="detail-prose">{details.overview}</p>
        </div>
      </section>

      <section className="detail-section">
        <div className="detail-card">
          <div className="detail-card-head">
            <span className="detail-icon"><Target size={18}/></span>
            <h2>Requirements</h2>
          </div>
          <ul className="detail-req-list">
            {details.requirements.map(req => (
              <li key={req}><CheckCircle2 size={16}/><span>{req}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="detail-section">
        <div className="detail-section-title">
          <span className="eyebrow">ARCHITECTURE & BUILD</span>
          <h2>Implementation</h2>
        </div>
        <div className="detail-impl-grid">
          {details.implementation.map((item, idx) => (
            <div className="detail-impl-card" key={item.title}>
              <span className="impl-index">{String(idx + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-section detail-two-col">
        <div className="detail-card">
          <div className="detail-card-head">
            <span className="detail-icon"><Layers size={18}/></span>
            <h2>Results</h2>
          </div>
          <p className="detail-prose">{details.results}</p>
        </div>
        <div className="detail-card">
          <div className="detail-card-head">
            <span className="detail-icon"><Wrench size={18}/></span>
            <h2>Conclusion</h2>
          </div>
          <p className="detail-prose">{details.conclusion}</p>
        </div>
      </section>

      <section className="detail-section">
        <div className="detail-section-title">
          <span className="eyebrow">STACK BREAKDOWN</span>
          <h2>Technologies Used</h2>
        </div>
        <div className="detail-tech-grid">
          {details.technologies.map(tech => (
            <div className="detail-tech-card" key={tech.name}>
              <strong>{tech.name}</strong>
              <p>{tech.role}</p>
            </div>
          ))}
        </div>
      </section>

      <nav className="detail-pager" aria-label="Project navigation">
        {prevProject ? (
          <button type="button" className="pager-btn" onClick={() => onSelectProject(prevProject.id)}>
            <small><ArrowLeft size={13}/> Previous project</small>
            <strong>{prevProject.name}</strong>
          </button>
        ) : <span/>}
        {nextProject ? (
          <button type="button" className="pager-btn next" onClick={() => onSelectProject(nextProject.id)}>
            <small>Next project <ArrowRight size={13}/></small>
            <strong>{nextProject.name}</strong>
          </button>
        ) : <span/>}
      </nav>
    </article>
  )
}

export default ProjectDetail
