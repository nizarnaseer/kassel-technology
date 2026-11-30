import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronLeft, ShieldCheck, FileText } from 'lucide-react';

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy (PDPA) | Kassel Technology',
    metaDescription:
      'Privacy Policy and Personal Data Protection Act (PDPA 2010) notice for Kassel Technology (003252852-K), industrial automation system integrators in Malaysia.',
    canonical: 'https://www.kasseltech.com/privacy-policy',
    badge: 'MALAYSIA PDPA 2010 COMPLIANCE',
    updated: 'November 2026',
    intro:
      'Kassel Technology (Reg. No: 003252852-K) respects your privacy and is committed to protecting personal and corporate inquiry data in accordance with the Personal Data Protection Act 2010 (PDPA) of Malaysia.',
    sections: [
      {
        heading: '1. Information We Collect',
        items: [
          'Contact details submitted voluntarily through our Contact Form or Quick Link terminal: your name, company name, email address, phone/WhatsApp number, and technical project requirements.',
          'Basic technical metadata provided automatically by your browser and hosting infrastructure (such as IP-level security logs) to maintain site availability and prevent abuse.'
        ]
      },
      {
        heading: '2. How We Use Your Information',
        items: [
          'To respond to engineering inquiries, prepare project quotations, schedule site visits, or dispatch 24/7 emergency breakdown troubleshooting support.',
          'We do NOT sell, rent, or trade your contact details or plant technical specifications to third-party marketers.'
        ]
      },
      {
        heading: '3. Data Processing & Storage',
        items: [
          'Submitted inquiries are transmitted securely via HTTPS and processed using Formspree (email notification delivery) and Google Firebase Firestore (internal inquiry tracking).',
          'Access to inquiry records is restricted to authorized Kassel Technology engineering and management personnel.'
        ]
      },
      {
        heading: '4. Data Retention & Your PDPA Rights',
        items: [
          'We retain inquiry records only as long as reasonably necessary to support project scoping, ongoing maintenance contracts, or statutory business obligations.',
          'You may request access to, correction of, or deletion of your personal data at any time by contacting us at kasseltechnology@gmail.com or +60 14-400 3060.'
        ]
      }
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    metaTitle: 'Terms & Conditions | Kassel Technology',
    metaDescription:
      'Website Terms & Conditions for Kassel Technology (003252852-K) — PLC, Robotics, SCADA & Industrial Automation Services in Malaysia.',
    canonical: 'https://www.kasseltech.com/terms',
    badge: 'WEBSITE & ENGINEERING NOTICE',
    updated: 'November 2026',
    intro:
      'By accessing or using https://www.kasseltech.com/, operated by Kassel Technology (Reg. No: 003252852-K), you agree to the terms outlined below.',
    sections: [
      {
        heading: '1. Informational Scope & Quotations',
        items: [
          'Technical case studies, automation capabilities, and estimated timelines published on this website are provided for general informational purposes only.',
          'Formal engineering scope, pricing, warranty terms, and delivery schedules are governed strictly by written quotations, purchase orders, or service agreements issued by Kassel Technology.'
        ]
      },
      {
        heading: '2. 24/7 Emergency Breakdown Support',
        items: [
          'On-site mobilization and response times depend on factory location, technician availability, and site safety/permit-to-work clearance.',
          'For urgent plant stoppages, please call our hotline directly at +60 14-400 3060 rather than relying solely on web forms.'
        ]
      },
      {
        heading: '3. Intellectual Property',
        items: [
          'All site copy, project photographs, custom diagrams, and branding belong to Kassel Technology unless otherwise noted. Unauthorized scraping, reproduction, or commercial reuse is prohibited.',
          'Third-party automation trademarks referenced (such as Siemens, Allen-Bradley, Mitsubishi, Omron, and Keyence) remain the property of their respective owners and indicate technical compatibility.'
        ]
      },
      {
        heading: '4. Limitation of Liability & Governing Law',
        items: [
          'Kassel Technology is not liable for indirect or consequential losses arising from temporary website unavailability or reliance on general online descriptions without a formal engineering assessment.',
          'These terms are governed by the laws of Malaysia. Registered Office: 4, Jalan Saga 24, Taman Saga, 68000 Ampang, Selangor.'
        ]
      }
    ]
  }
};

/**
 * Shared page template for Privacy Policy and Terms & Conditions routes.
 */
export default function LegalPage({ type = 'privacy' }) {
  const doc = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy;
  const Icon = type === 'privacy' ? ShieldCheck : FileText;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [type]);

  return (
    <>
      <Helmet>
        <title>{doc.metaTitle}</title>
        <meta name="description" content={doc.metaDescription} />
        <link rel="canonical" href={doc.canonical} />
      </Helmet>

      <section className="legal-section">
        <div className="legal-container">
          <Link to="/" className="legal-back-link">
            <ChevronLeft size={16} />
            <span>Back to Home</span>
          </Link>

          <article className="legal-card glass-card animated">
            <div className="legal-header">
              <div className="legal-badge-row">
                <Icon size={18} className="text-cyan" />
                <span className="legal-badge">{doc.badge}</span>
              </div>
              <h1 className="legal-title">{doc.title}</h1>
              <p className="legal-meta">Kassel Technology (003252852-K) • Last updated: {doc.updated}</p>
              <p className="legal-intro">{doc.intro}</p>
            </div>

            <div className="legal-body">
              {doc.sections.map((sec) => (
                <div key={sec.heading} className="legal-block">
                  <h2>{sec.heading}</h2>
                  <ul>
                    {sec.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="legal-footer-contact">
              <span>Questions? Contact us at </span>
              <a href="mailto:kasseltechnology@gmail.com">kasseltechnology@gmail.com</a>
              <span> or </span>
              <a href="tel:+60144003060">+60 14-400 3060</a>.
            </div>
          </article>
        </div>

        <style>{`
          .legal-section {
            padding-top: 8rem;
            padding-bottom: 5rem;
            min-height: 85vh;
          }
          .legal-container {
            max-width: 900px;
            margin: 0 auto;
          }
          .legal-back-link {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            padding: 0.5rem 1rem;
            margin-bottom: 1.75rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            border-radius: 20px;
            color: var(--text-primary);
            font-size: 0.85rem;
            font-weight: 600;
          }
          .legal-back-link:hover {
            border-color: var(--accent-cyan);
            color: var(--accent-cyan);
          }
          .legal-card {
            padding: 3rem;
          }
          .legal-card:hover {
            transform: none;
          }
          .legal-badge-row {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 0.75rem;
          }
          .legal-badge {
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.12em;
            color: var(--accent-cyan);
          }
          .legal-title {
            font-size: 2.25rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
            color: var(--text-primary);
          }
          .legal-meta {
            font-size: 0.85rem;
            color: var(--text-muted);
            margin-bottom: 1.5rem;
          }
          .legal-intro {
            color: var(--text-secondary);
            line-height: 1.7;
            padding-bottom: 1.75rem;
            border-bottom: 1px solid var(--border-color);
          }
          .legal-body {
            display: flex;
            flex-direction: column;
            gap: 1.75rem;
            margin-top: 1.75rem;
          }
          .legal-block h2 {
            font-size: 1.15rem;
            color: var(--text-primary);
            margin-bottom: 0.65rem;
          }
          .legal-block ul {
            padding-left: 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
          }
          .legal-block li {
            color: var(--text-secondary);
            font-size: 0.95rem;
            line-height: 1.65;
          }
          .legal-footer-contact {
            margin-top: 2.25rem;
            padding-top: 1.5rem;
            border-top: 1px solid var(--border-color);
            font-size: 0.9rem;
            color: var(--text-muted);
          }
          .legal-footer-contact a {
            color: var(--accent-cyan);
            font-weight: 600;
          }
          .legal-footer-contact a:hover {
            text-decoration: underline;
          }
          @media (max-width: 600px) {
            .legal-card {
              padding: 1.75rem 1.25rem;
            }
            .legal-title {
              font-size: 1.75rem;
            }
          }
        `}</style>
      </section>
    </>
  );
}
