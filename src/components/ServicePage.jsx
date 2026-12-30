import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, ChevronLeft, ChevronRight, Phone, Cpu, ShieldCheck } from 'lucide-react';
import { servicePages } from '../data/servicePages';
import { initialProjects } from '../data/initialProjects';
import NotFound from './NotFound';
import { trackEvent } from '../utils/analytics';

/**
 * Dedicated SEO/GEO/AEO/SXO landing page for each core Kassel Technology service.
 */
export default function ServicePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const service = servicePages.find((s) => s.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return <NotFound />;
  }

  const otherServices = servicePages.filter((s) => s.slug !== slug);
  const pageUrl = `https://www.kasseltech.com/services/${service.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        description: service.metaDescription,
        url: pageUrl,
        provider: {
          '@type': 'LocalBusiness',
          name: 'Kassel Technology',
          url: 'https://www.kasseltech.com',
          telephone: '+60144003060'
        },
        areaServed: 'Malaysia'
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kasseltech.com/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.kasseltech.com/#services' },
          { '@type': 'ListItem', position: 3, name: service.title, item: pageUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  const handleRequestQuote = () => {
    trackEvent('quote_cta_click', { source: 'service_page', service: service.slug });
    navigate('/', {
      state: {
        prefill: {
          subject: service.contactSubject,
          message: `Hi Kassel Technology, I would like to request a quotation for ${service.title}.`
        }
      }
    });
  };

  return (
    <>
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={service.metaTitle} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:image" content="https://www.kasseltech.com/kassel_og_image.png" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="service-landing-section">
        <div className="service-landing-container">
          <nav aria-label="Breadcrumb" className="service-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/#services">Services</Link>
            <span>/</span>
            <span className="text-cyan">{service.title}</span>
          </nav>

          <Link to="/" className="service-back-btn">
            <ChevronLeft size={16} />
            <span>Back to Home</span>
          </Link>

          <div className="service-hero-card glass-card animated">
            <span className="service-pill">{service.badge}</span>
            <h1 className="service-landing-h1">{service.h1}</h1>
            <p className="service-landing-summary">{service.summary}</p>

            <div className="service-cta-row">
              <button type="button" onClick={handleRequestQuote} className="btn-primary">
                <span>Request Quote for This Service</span>
                <ChevronRight size={16} />
              </button>
              <a
                href={`https://wa.me/60144003060?text=${encodeURIComponent(`Hi Kassel Technology, I need assistance with ${service.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                onClick={() => trackEvent('whatsapp_click', { source: 'service_page', service: service.slug })}
              >
                <span>WhatsApp Engineer</span>
              </a>
              <a
                href="tel:+60144003060"
                className="btn-secondary"
                onClick={() => trackEvent('call_click', { source: 'service_page', service: service.slug })}
              >
                <Phone size={15} />
                <span>+60 14-400 3060</span>
              </a>
            </div>
          </div>

          <div className="service-two-col">
            <div className="glass-card service-box">
              <h2>
                <CheckCircle2 size={18} className="text-cyan" />
                <span>Engineering Capabilities</span>
              </h2>
              <ul className="service-bullet-list">
                {service.capabilities.map((cap, idx) => (
                  <li key={idx}>
                    <ChevronRight size={14} className="text-cyan" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card service-box">
              <h2>
                <Cpu size={18} className="text-cyan" />
                <span>Supported Platforms &amp; Standards</span>
              </h2>
              <ul className="service-bullet-list">
                {service.platforms.map((plat, idx) => (
                  <li key={idx}>
                    <ChevronRight size={14} className="text-cyan" />
                    <span>{plat}</span>
                  </li>
                ))}
              </ul>

              <div className="service-industries-wrap">
                <span className="service-sub-label">Industries Served</span>
                <div className="service-tags">
                  {service.industries.map((ind) => (
                    <span key={ind} className="service-tag">{ind}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card service-box" style={{ marginTop: '1.5rem' }}>
            <h2>
              <ShieldCheck size={18} className="text-cyan" />
              <span>Frequently Asked Questions</span>
            </h2>
            <div className="service-faq-list">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="service-faq-item">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="service-related-block">
            <h2>Explore Related Services &amp; Case Studies</h2>
            <div className="service-related-grid">
              {otherServices.map((item) => (
                <Link key={item.slug} to={`/services/${item.slug}`} className="glass-card service-related-card">
                  <span className="service-related-badge">{item.badge}</span>
                  <h3>{item.title}</h3>
                  <span className="service-related-link">
                    <span>Learn More</span>
                    <ChevronRight size={14} />
                  </span>
                </Link>
              ))}
              {initialProjects.slice(0, 1).map((proj) => (
                <Link key={proj.id} to={`/projects/${proj.slug}`} className="glass-card service-related-card">
                  <span className="service-related-badge">Case Study</span>
                  <h3>{proj.title}</h3>
                  <span className="service-related-link">
                    <span>View Specs</span>
                    <ChevronRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          .service-landing-section {
            padding-top: 8rem;
            padding-bottom: 5rem;
            min-height: 85vh;
          }
          .service-landing-container {
            max-width: 1100px;
            margin: 0 auto;
          }
          .service-breadcrumb {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.85rem;
            color: var(--text-muted);
            margin-bottom: 1.25rem;
          }
          .service-breadcrumb a {
            color: var(--text-secondary);
          }
          .service-breadcrumb a:hover {
            color: var(--accent-cyan);
          }
          .service-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            padding: 0.5rem 1rem;
            margin-bottom: 1.5rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            border-radius: 20px;
            color: var(--text-primary);
            font-size: 0.85rem;
            font-weight: 600;
          }
          .service-back-btn:hover {
            border-color: var(--accent-cyan);
            color: var(--accent-cyan);
          }
          .service-hero-card {
            padding: 2.75rem;
            margin-bottom: 1.5rem;
          }
          .service-hero-card:hover,
          .service-box:hover {
            transform: none;
          }
          .service-pill {
            display: inline-block;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.12em;
            color: var(--accent-cyan);
            margin-bottom: 0.75rem;
          }
          .service-landing-h1 {
            font-size: 2.25rem;
            line-height: 1.2;
            color: var(--text-primary);
            margin-bottom: 1rem;
          }
          .service-landing-summary {
            color: var(--text-secondary);
            font-size: 1.02rem;
            line-height: 1.7;
            max-width: 820px;
            margin-bottom: 1.75rem;
          }
          .service-cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .service-two-col {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
          }
          .service-box {
            padding: 2rem;
          }
          .service-box h2 {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 1.15rem;
            margin-bottom: 1.25rem;
            color: var(--text-primary);
          }
          .service-bullet-list {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }
          .service-bullet-list li {
            display: flex;
            align-items: flex-start;
            gap: 0.5rem;
            color: var(--text-secondary);
            font-size: 0.94rem;
            line-height: 1.55;
          }
          .service-bullet-list li svg {
            flex-shrink: 0;
            margin-top: 4px;
          }
          .service-industries-wrap {
            margin-top: 1.5rem;
            padding-top: 1.25rem;
            border-top: 1px solid var(--border-color);
          }
          .service-sub-label {
            display: block;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--text-muted);
            margin-bottom: 0.65rem;
          }
          .service-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
          }
          .service-tag {
            font-size: 0.8rem;
            padding: 0.3rem 0.7rem;
            border-radius: 6px;
            background: rgba(6, 182, 212, 0.08);
            border: 1px solid rgba(6, 182, 212, 0.25);
            color: var(--text-primary);
          }
          .service-faq-list {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
          }
          .service-faq-item h3 {
            font-size: 1rem;
            color: var(--text-primary);
            margin-bottom: 0.35rem;
          }
          .service-faq-item p {
            color: var(--text-secondary);
            font-size: 0.92rem;
            line-height: 1.6;
          }
          .service-related-block {
            margin-top: 2.75rem;
          }
          .service-related-block h2 {
            font-size: 1.35rem;
            margin-bottom: 1.25rem;
            color: var(--text-primary);
          }
          .service-related-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
          }
          .service-related-card {
            padding: 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
          }
          .service-related-badge {
            font-size: 0.72rem;
            font-weight: 700;
            text-transform: uppercase;
            color: var(--accent-cyan);
          }
          .service-related-card h3 {
            font-size: 0.98rem;
            color: var(--text-primary);
            margin: 0;
          }
          .service-related-link {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            font-size: 0.82rem;
            color: var(--text-muted);
            margin-top: auto;
            padding-top: 0.5rem;
          }
          @media (max-width: 768px) {
            .service-two-col {
              grid-template-columns: 1fr;
            }
            .service-hero-card {
              padding: 1.75rem 1.25rem;
            }
            .service-landing-h1 {
              font-size: 1.7rem;
            }
          }
        `}</style>
      </section>
    </>
  );
}
