import React from 'react';

const PLATFORMS = [
  'Siemens S7 / TIA Portal',
  'Allen-Bradley',
  'Omron',
  'Mitsubishi',
  'WinCC / Ignition SCADA',
  'Modbus RTU / TCP'
];

const INDUSTRIES = [
  'F&B / FMCG',
  'Glove & Medical',
  'Water & Utilities',
  'Packaging & Logistics',
  'Recycling & Manufacturing'
];

/**
 * Compact compatibility & industries bar so factory engineers verify PLC/SCADA
 * fit and industry coverage in seconds.
 */
export default function TrustStrip() {
  return (
    <section className="trust-strip-section" aria-label="Supported Platforms and Industries">
      <div className="trust-strip-card glass-card">
        <div className="trust-group">
          <span className="trust-label">Supported PLC &amp; SCADA Platforms</span>
          <div className="trust-pills">
            {PLATFORMS.map((item) => (
              <span key={item} className="trust-pill platform">{item}</span>
            ))}
          </div>
        </div>

        <div className="trust-divider" aria-hidden="true"></div>

        <div className="trust-group">
          <span className="trust-label">Industries Served Across Malaysia</span>
          <div className="trust-pills">
            {INDUSTRIES.map((item) => (
              <span key={item} className="trust-pill industry">{item}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .trust-strip-section {
          padding-top: 1.5rem;
          padding-bottom: 1.5rem;
        }
        .trust-strip-card {
          padding: 1.75rem 2rem;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 2rem;
          align-items: center;
        }
        .trust-strip-card:hover {
          transform: none;
        }
        .trust-group {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .trust-label {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-cyan);
        }
        .trust-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .trust-pill {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          border: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
        }
        .trust-pill.platform {
          border-color: rgba(6, 182, 212, 0.25);
          background: rgba(6, 182, 212, 0.06);
        }
        .trust-divider {
          width: 1px;
          height: 64px;
          background: var(--border-color);
        }
        @media (max-width: 900px) {
          .trust-strip-card {
            grid-template-columns: 1fr;
            gap: 1.25rem;
            padding: 1.5rem;
          }
          .trust-divider {
            width: 100%;
            height: 1px;
          }
        }
      `}</style>
    </section>
  );
}
