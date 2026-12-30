import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

const CONTACT_COOLDOWN_MS = 60 * 1000;
const LAST_SUBMIT_KEY = 'kassel_contact_last_submit';

export default function Contact({ addMessage, prefill }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
    website: '' // Honeypot field for automated bots
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (prefill) {
      setFormData(prev => ({
        ...prev,
        subject: prefill.subject || prev.subject,
        message: prefill.message || prev.message
      }));
      setIsSubmitted(false);
      setSubmitError('');
    }
  }, [prefill]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneDigits.length < 8) {
      newErrors.phone = 'Enter a valid phone or WhatsApp number (min 8 digits)';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide at least a short description (min 10 characters)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent bot trap
    if (formData.website.trim() !== '') {
      setIsSubmitted(true);
      return;
    }

    // Simple client-side rate limiting
    const lastSubmit = Number(sessionStorage.getItem(LAST_SUBMIT_KEY) || '0');
    const remainingSec = Math.ceil((CONTACT_COOLDOWN_MS - (Date.now() - lastSubmit)) / 1000);
    if (lastSubmit && remainingSec > 0) {
      setSubmitError(`Please wait ${remainingSec} seconds before sending another inquiry.`);
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    const { website: _ignoredHoneypot, ...payload } = formData;
    let formspreeOk = false;

    try {
      const response = await fetch('https://formspree.io/f/mjgqwear', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      formspreeOk = response.ok;
    } catch (error) {
      console.error('Formspree error:', error);
    }

    if (!formspreeOk) {
      setIsSubmitting(false);
      setSubmitError(
        'We could not deliver your inquiry due to a network or mail server issue. Please try again or contact us directly via WhatsApp (+60 14-400 3060).'
      );
      return;
    }

    try {
      const newMessage = {
        id: 'msg-' + Date.now(),
        ...payload,
        date: new Date().toISOString(),
        read: false
      };
      await addMessage(newMessage);
    } catch (dbErr) {
      console.error('Backup inquiry log failed:', dbErr);
    }

    sessionStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
    trackEvent('generate_lead', { source: 'contact_form', subject: payload.subject });
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      subject: 'General Inquiry',
      message: '',
      website: ''
    });
    setIsSubmitting(false);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 6000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-header">
        <span className="section-subtitle">Get in Touch</span>
        <h2 className="section-title">Connect With Our Team</h2>
        <p className="section-description">
          Ready to optimize your production output or resolve an urgent machine breakdown? Drop us a message or call our support line.
        </p>
      </div>

      <div className="contact-grid">
        
        {/* Contact Info Details Panel */}
        <div className="contact-info-panel glass-card">
          <h3 className="panel-title-large">Direct Channels</h3>
          <p className="info-intro-text">
            Reach out via phone or email for immediate replies, or visit our Ampang office during standard operating hours.
          </p>

          <div className="info-items-container">
            <div className="contact-info-item">
              <div className="info-icon text-cyan"><Phone size={20} /></div>
              <div>
                <span className="info-label">Phone Hotline</span>
                <a href="tel:+60144003060" className="info-val">+60 14-400 3060</a>
                <span className="info-sub-val text-amber">Breakdown &amp; technical support line</span>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon text-cyan"><Mail size={20} /></div>
              <div>
                <span className="info-label">Email Support</span>
                <a href="mailto:kasseltechnology@gmail.com" className="info-val">kasseltechnology@gmail.com</a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon text-cyan"><Clock size={20} /></div>
              <div>
                <span className="info-label">Office Hours</span>
                <span className="info-val">Mon - Fri: 9:00 AM - 6:00 PM</span>
                <span className="info-sub-val">Saturday: 9:00 AM - 1:00 PM • Sunday: Closed</span>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon text-cyan"><MapPin size={20} /></div>
              <div>
                <span className="info-label">Office Address</span>
                <p className="info-val-address">
                  No.26, Ground Level, Putri Park Plaza,<br />
                  Jalan 28, Taman Putra, 68000 Ampang,<br />
                  Selangor, Malaysia
                </p>
              </div>
            </div>
          </div>
          
          {/* Quick CTA Buttons */}
          <div className="contact-quick-cta-group">
            <a 
              href="https://wa.me/60144003060?text=Hi%20Kassel%20Technology,%20I'm%20interested%20in%20your%20automation%20services." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-quick-whatsapp"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="btn-icon-wa">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.528 2.022 14.07 1 11.993 1.002 6.561 1.002 2.137 5.372 2.133 10.8c-.001 1.73.476 3.414 1.381 4.896l-.999 3.647 3.734-.972c1.42.776 2.946 1.185 4.5 1.187zm11.75-6.82c-.3-.15-1.77-.874-2.04-.974-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-1.125-.56-1.92-1.024-2.674-2.318-.2-.34.2-.315.572-.888.07-.15.035-.28-.018-.38-.052-.1-.47-1.13-.644-1.553-.171-.41-.344-.35-.47-.35-.12 0-.26-.05-.4-.05-.14 0-.37.05-.56.26-.19.21-.73.71-.73 1.73s.74 2.01 1.07 2.45c.34.44 2.82 4.3 6.83 6.03.954.412 1.7.66 2.28.845.96.305 1.83.26 2.52.16.77-.11 2.38-.97 2.72-1.9.34-.93.34-1.73.24-1.9-.1-.17-.3-.27-.6-.42z"/>
              </svg>
              <span>WhatsApp Chat</span>
            </a>
            <a href="tel:+60144003060" className="btn-quick-call">
              <Phone size={18} />
              <span>Call Hotline</span>
            </a>
          </div>
        </div>

        {/* Contact Form Panel */}
        <div className="contact-form-panel glass-card">
          <h3 className="panel-title-large">Send a Message</h3>
          
          {isSubmitted ? (
            <div className="success-banner animated">
              <CheckCircle size={40} className="text-cyan" />
              <div>
                <h4>Message Sent Successfully!</h4>
                <p>Thank you for reaching out. A Kassel Technology engineer will contact you shortly.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Invisible honeypot field to trap automated spam bots */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  type="text"
                  id="contact-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              {submitError && (
                <div className="submit-error-banner" role="alert">
                  <AlertCircle size={18} />
                  <span>{submitError}</span>
                </div>
              )}
              
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Your Name *</label>
                  <input 
                    type="text" 
                    id="contact-name"
                    name="name" 
                    className={`form-input ${errors.name ? 'error-border' : ''}`} 
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-company">Company Name</label>
                  <input 
                    type="text" 
                    id="contact-company"
                    name="company" 
                    className="form-input" 
                    placeholder="e.g. Acme Corp"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email Address *</label>
                  <input 
                    type="email" 
                    id="contact-email"
                    name="email" 
                    className={`form-input ${errors.email ? 'error-border' : ''}`} 
                    placeholder="e.g. john@company.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone / WhatsApp Number *</label>
                  <input 
                    type="text" 
                    id="contact-phone"
                    name="phone" 
                    className={`form-input ${errors.phone ? 'error-border' : ''}`} 
                    placeholder="e.g. +60123456789"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">Inquiry Subject</label>
                <select 
                  id="contact-subject"
                  name="subject" 
                  className="form-input select-input"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="PLC & SCADA Development">PLC & SCADA Development</option>
                  <option value="Control Panel Wiring">Control Panel Wiring</option>
                  <option value="Emergency Breakdown Service">Emergency Breakdown Service</option>
                  <option value="Vocational Training">Vocational Training</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Detailed Requirements *</label>
                <textarea 
                  id="contact-message"
                  name="message" 
                  rows="5" 
                  className={`form-input textarea-input ${errors.message ? 'error-border' : ''}`} 
                  placeholder="Tell us about your machine models, required integrations, or issue description..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>

              <button type="submit" className="btn-primary btn-submit-form" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="spin-icon" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>

              <p className="form-pdpa-note">
                By submitting this form, you agree to our{' '}
                <Link to="/privacy-policy">Privacy Policy (PDPA)</Link>.
              </p>

            </form>
          )}

        </div>

      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 3rem;
          align-items: start;
        }

        .contact-info-panel, .contact-form-panel {
          padding: 3rem;
        }

        .panel-title-large {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 1.25rem;
          color: var(--text-primary);
        }

        .info-intro-text {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 2.5rem;
        }

        .info-items-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-bottom: 2.5rem;
        }

        .contact-info-item {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
        }

        .info-icon {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          background: rgba(6, 182, 212, 0.05);
          border: 1px solid rgba(6, 182, 212, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .info-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 0.25rem;
        }

        .info-val {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        a.info-val:hover {
          color: var(--accent-cyan);
          text-decoration: underline;
        }

        .info-sub-val {
          display: block;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
        }

        .info-val-address {
          font-size: 0.95rem;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .contact-quick-cta-group {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
        }

        .btn-quick-whatsapp {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: rgba(37, 211, 102, 0.05);
          border: 1px solid rgba(37, 211, 102, 0.2);
          border-radius: 6px;
          color: #25d366;
          font-family: var(--font-heading);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-smooth);
          flex: 1;
        }

        .btn-quick-whatsapp:hover {
          background: rgba(37, 211, 102, 0.15);
          border-color: #25d366;
          box-shadow: 0 0 15px rgba(37, 211, 102, 0.3);
          transform: translateY(-2px);
        }

        .btn-quick-call {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: rgba(6, 182, 212, 0.05);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 6px;
          color: var(--accent-cyan);
          font-family: var(--font-heading);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-smooth);
          flex: 1;
        }

        .btn-quick-call:hover {
          background: rgba(6, 182, 212, 0.15);
          border-color: var(--accent-cyan);
          box-shadow: var(--glow-cyan);
          transform: translateY(-2px);
        }

        .btn-icon-wa {
          margin-top: 1px;
        }

        .contact-bank-card {
          background: rgba(6, 182, 212, 0.03);
          border: 1px solid rgba(6, 182, 212, 0.1);
          padding: 1.25rem;
          border-radius: 8px;
        }

        .bank-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 0.5rem;
        }

        .bank-header h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .bank-body p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Form Details */
        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .select-input {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 1.2em;
          padding-right: 2.5rem;
        }

        .select-input option {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .textarea-input {
          resize: vertical;
        }

        .btn-submit-form {
          margin-top: 1rem;
          align-self: flex-start;
          width: auto;
        }

        .btn-submit-form:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .hp-field {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          overflow: hidden;
          opacity: 0;
          pointer-events: none;
        }

        .submit-error-banner {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          padding: 0.85rem 1rem;
          margin-bottom: 1rem;
          border-radius: 6px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          font-size: 0.85rem;
          line-height: 1.5;
        }

        .submit-error-banner svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: #ef4444;
        }

        .form-pdpa-note {
          margin-top: 0.65rem;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .form-pdpa-note a {
          color: var(--accent-cyan);
        }

        .form-pdpa-note a:hover {
          text-decoration: underline;
        }

        .error-border {
          border-color: #ef4444 !important;
        }

        .error-text {
          font-size: 0.75rem;
          color: #ef4444;
          display: block;
          margin-top: 0.35rem;
          font-weight: 500;
        }

        .success-banner {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background: rgba(6, 182, 212, 0.05);
          border: 1px solid var(--accent-cyan);
          padding: 2rem;
          border-radius: 8px;
          margin-top: 2rem;
        }

        .success-banner h4 {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--accent-cyan);
          margin-bottom: 0.25rem;
        }

        .success-banner p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .form-row-2 {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .contact-info-panel, .contact-form-panel {
            padding: 1.5rem;
          }
          .btn-submit-form {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
