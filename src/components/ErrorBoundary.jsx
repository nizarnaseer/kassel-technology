import React from 'react';
import { AlertTriangle, RotateCcw, Home, PhoneCall } from 'lucide-react';

/**
 * Top-level React ErrorBoundary so unexpected runtime exceptions render a
 * recoverable screen instead of crashing to a blank page.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected application error'
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className="page-status-section">
          <div className="status-card glass-card animated">
            <div className="status-icon-badge">
              <AlertTriangle size={36} className="text-amber" />
            </div>
            <span className="status-code-tag">RUNTIME RECOVERY</span>
            <h1 className="status-heading">Something Went Wrong</h1>
            <p className="status-description">
              An unexpected interface error occurred. Please reload the page, or reach our engineering hotline immediately if you need urgent assistance.
            </p>
            <div className="status-actions">
              <button type="button" onClick={this.handleReload} className="btn-primary">
                <RotateCcw size={16} />
                <span>Reload Page</span>
              </button>
              <button type="button" onClick={this.handleGoHome} className="btn-secondary">
                <Home size={16} />
                <span>Return Home</span>
              </button>
              <a href="tel:+60144003060" className="btn-secondary">
                <PhoneCall size={16} />
                <span>+60 14-400 3060</span>
              </a>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
