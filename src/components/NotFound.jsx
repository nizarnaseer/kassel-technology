import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AlertTriangle, Home, FolderKanban, PhoneCall } from 'lucide-react';

/**
 * Custom 404 page for unmatched routes so visitors and search crawlers
 * never land on an empty shell.
 */
export default function NotFound() {
  const navigate = useNavigate();

  const handleViewProjects = (e) => {
    e.preventDefault();
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <>
      <Helmet>
        <title>404 Page Not Found | Kassel Technology</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="page-status-section">
        <div className="status-card glass-card animated">
          <div className="status-icon-badge">
            <AlertTriangle size={36} className="text-amber" />
          </div>
          <span className="status-code-tag">ERROR 404 // ROUTE OFFLINE</span>
          <h1 className="status-heading">Page Not Found</h1>
          <p className="status-description">
            The requested route does not exist or has been relocated. Use the links below to inspect our automation services, project case studies, or reach our engineering team.
          </p>

          <div className="status-actions">
            <Link to="/" className="btn-primary">
              <Home size={16} />
              <span>Return Home</span>
            </Link>
            <a href="/#projects" onClick={handleViewProjects} className="btn-secondary">
              <FolderKanban size={16} />
              <span>View Projects</span>
            </a>
            <a href="tel:+60144003060" className="btn-secondary">
              <PhoneCall size={16} />
              <span>Contact Support</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
