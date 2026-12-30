import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, Cpu, ClipboardList, CheckCircle2, ChevronRight, AlertCircle, ChevronLeft } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export default function ProjectDetail({ projects }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  const project = projects.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const handleBackToProjects = () => {
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  const handleContactClick = () => {
    if (!project) return;
    trackEvent('quote_cta_click', { source: 'project_detail', project: project.slug });
    navigate('/', {
      state: {
        prefill: {
          subject: 'PLC & SCADA Development',
          message: `Hi Kassel Technology, I would like to consult on a project similar to: ${project.title}.`
        }
      }
    });
  };

  if (projects.length === 0) {
    return (
      <section className="page-status-section">
        <div className="loader" aria-label="Loading project case study"></div>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="page-status-section">
        <div className="status-card glass-card animated">
          <div className="status-icon-badge">
            <AlertCircle size={36} className="text-amber" />
          </div>
          <span className="status-code-tag">CASE STUDY UNAVAILABLE</span>
          <h1 className="status-heading">Project Not Found</h1>
          <p className="status-description">The case study you are looking for does not exist or has been removed.</p>
          <div className="status-actions">
            <Link to="/" className="btn-primary">Return Home</Link>
          </div>
        </div>
      </section>
    );
  }

  const relatedProjects = projects.filter(p => p.slug !== slug).slice(0, 3);

  // Generate Article + BreadcrumbList JSON-LD Schema for this specific project
  const projectUrl = `https://www.kasseltech.com/projects/${project.slug}`;
  const projectDesc = project.overview || project.description.substring(0, 155);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": project.title,
        "description": projectDesc,
        "image": `https://www.kasseltech.com${project.image}`,
        "datePublished": project.date,
        "mainEntityOfPage": projectUrl,
        "author": {
          "@type": "Organization",
          "name": "Kassel Technology"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Kassel Technology",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.kasseltech.com/kassel_logo.png"
          }
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.kasseltech.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Projects",
            "item": "https://www.kasseltech.com/#projects"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": project.title,
            "item": projectUrl
          }
        ]
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>{project.title} | Case Study | Kassel Technology</title>
        <meta name="description" content={projectDesc} />
        <link rel="canonical" href={projectUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={projectUrl} />
        <meta property="og:title" content={`${project.title} | Kassel Technology`} />
        <meta property="og:description" content={projectDesc} />
        <meta property="og:image" content={`https://www.kasseltech.com${project.image}`} />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content={`${project.title} | Kassel Technology`} />
        <meta property="twitter:description" content={projectDesc} />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>

      <section className="projects-section" style={{ paddingTop: '8rem', minHeight: '100vh' }}>
        <div className="container-custom">
          
          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Link to="/" style={{ color: 'var(--text-secondary)' }}>Home</Link>
            <span>/</span>
            <Link to="/#projects" style={{ color: 'var(--text-secondary)' }}>Projects</Link>
            <span>/</span>
            <span style={{ color: 'var(--accent-cyan)' }}>{project.title}</span>
          </nav>

          <button onClick={handleBackToProjects} className="btn-read-specs" style={{ marginBottom: '2rem', display: 'inline-flex', padding: '0.5rem 1rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '20px', color: '#e2e8f0', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <ChevronLeft size={16} style={{ marginRight: '8px' }} />
            <span>Back to Projects</span>
          </button>

          <div className="modal-container glass-card animated" style={{ position: 'relative', width: '100%', maxWidth: '1100px', margin: '0 auto', maxHeight: 'none', transform: 'none' }}>
            <div className="modal-scroll-body" style={{ maxHeight: 'none', overflowY: 'visible', padding: '2rem' }}>
              <div className="modal-grid">
                
                {/* Left side info */}
                <div className="modal-primary-info">
                  <div className="modal-header">
                    <span className="modal-category">{project.category}</span>
                    <h1 className="modal-title text-cyan">{project.title}</h1>
                  </div>
                  
                  <div className="modal-metadata">
                    <div className="meta-item">
                      <User size={16} className="text-cyan" />
                      <div>
                        <span className="meta-label">Client / System Integrator</span>
                        <span className="meta-val">{project.client}</span>
                      </div>
                    </div>
                    <div className="meta-item">
                      <Calendar size={16} className="text-cyan" />
                      <div>
                        <span className="meta-label">Commissioned Date</span>
                        <span className="meta-val">{project.date}</span>
                      </div>
                    </div>
                  </div>

                  <p className="modal-desc-text">{project.description}</p>

                  <div className="tech-badge-container modal-techs">
                    <span className="tech-heading-label">Integrated Technologies:</span>
                    <div className="tech-badges-row">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-badge-large">{tech}</span>
                      ))}
                    </div>
                  </div>

                  {/* Before & After retrofits */}
                  {(project.beforeSpec || project.afterSpec) && (
                    <div className="retrofit-comparison-box">
                      <h3 className="modal-section-title">Retrofit Transition Details</h3>
                      <div className="comparison-cols">
                        <div className="comparison-card before">
                          <span className="comparison-badge before">Before Retrofit</span>
                          <p>{project.beforeSpec}</p>
                        </div>
                        <div className="comparison-card after">
                          <span className="comparison-badge after">After Commissioning</span>
                          <p>{project.afterSpec}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right side info (Scope, Features, Outcomes) */}
                <div className="modal-secondary-info">
                  <img src={project.image} alt={project.title} className="modal-feature-img" />

                  {project.scopeOfWork && project.scopeOfWork.length > 0 && (
                    <div className="modal-list-section">
                      <h3 className="modal-section-title">
                        <ClipboardList size={16} className="text-cyan" />
                        <span>Scope of Work</span>
                      </h3>
                      <ul className="modal-bullets">
                        {project.scopeOfWork.map((item, idx) => (
                          <li key={idx}>
                            <ChevronRight size={12} className="text-cyan text-align-top-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.features && project.features.length > 0 && (
                    <div className="modal-list-section">
                      <h3 className="modal-section-title">
                        <Cpu size={16} className="text-cyan" />
                        <span>Core Features Implemented</span>
                      </h3>
                      <ul className="modal-bullets">
                        {project.features.map((item, idx) => (
                          <li key={idx}>
                            <CheckCircle2 size={12} className="text-cyan text-align-top-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.outcomes && project.outcomes.length > 0 && (
                    <div className="modal-list-section">
                      <h3 className="modal-section-title">
                        <CheckCircle2 size={16} className="text-amber" />
                        <span>Project Outcomes</span>
                      </h3>
                      <ul className="modal-bullets font-semibold">
                        {project.outcomes.map((item, idx) => (
                          <li key={idx}>
                            <div className="outcome-bullet"></div>
                            <span className="text-white">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

              </div>
            </div>
            
            <div className="modal-footer" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem', marginTop: '1.5rem', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <button onClick={handleContactClick} className="btn-primary">Consult on Similar Project</button>
              <a
                href={`https://wa.me/60144003060?text=${encodeURIComponent(`Hi Kassel Technology, I'd like to discuss a project similar to: ${project.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                WhatsApp Engineer (+60 14-400 3060)
              </a>
            </div>
          </div>

          {relatedProjects.length > 0 && (
            <div style={{ maxWidth: '1100px', margin: '3rem auto 0 auto' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
                More Automation Case Studies
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
                {relatedProjects.map(rel => (
                  <Link
                    key={rel.id}
                    to={`/projects/${rel.slug}`}
                    className="glass-card"
                    style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
                  >
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-cyan)' }}>{rel.category}</span>
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', margin: 0 }}>{rel.title}</h3>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                      <span>View Specs</span>
                      <ChevronRight size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
