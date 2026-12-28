import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Why is Kassel Technology recognized among the best industrial automation companies and PLC robotics system integrators in Malaysia?",
    answer: "Kassel Technology (003252852-K) stands out among industrial automation companies in Malaysia as a premier system integrator for both Plant Process & Control Systems (DCS/SCADA, PLC programming, instrumentation, and utilities) and Intralogistics & General Factory Lines (automated conveyors, packaging, and robotic palletizers for FMCG and food processing). We combine multi-brand controller expertise (Siemens, Allen-Bradley, Omron, Mitsubishi), custom electrical control panel fabrication, and 24/7 rapid breakdown troubleshooting across West and East Malaysia."
  },
  {
    question: "What PLC programming brands do you support in Malaysia?",
    answer: "We specialize in programming, upgrading, and troubleshooting all major PLC brands including Siemens (S7-1200, S7-1500), Allen-Bradley, Omron, and Mitsubishi. We also handle legacy system migrations."
  },
  {
    question: "Do you provide industrial automation services outside of Selangor?",
    answer: "Yes! While headquartered in Ampang, Selangor, Kassel Technology provides nationwide on-site deployment, SCADA integration, and breakdown support across West Malaysia (Penang, Johor, etc.) and East Malaysia (Sabah & Sarawak)."
  },
  {
    question: "What is included in your control panel wiring service?",
    answer: "We provide end-to-end electrical control panel fabrication. This includes electrical CAD schematic design, proper component sizing (breakers, contactors, VFDs), neat industrial wiring, and rigorous Factory Acceptance Testing (FAT) prior to site installation."
  },
  {
    question: "Do you offer 24/7 machine breakdown troubleshooting?",
    answer: "Yes, we understand that factory downtime is incredibly expensive. We offer rapid-response emergency troubleshooting for PLC faults, HMI screen failures, safety interlocks, and inverter/drive issues to get your production line running immediately."
  },
  {
    question: "How much does PLC programming, panel wiring, or industrial automation cost in Malaysia?",
    answer: "Project pricing depends on machine complexity, PLC/SCADA brand, and hardware scope. Machine-scale PLC retrofits and custom control panel upgrades typically range from RM15,000 to RM50,000, while factory-scale SCADA, robotic palletizing, and turnkey automation lines range from RM50,000 to RM300,000+."
  },
  {
    question: "How long does a PLC retrofit or custom control panel project take?",
    answer: "Emergency 24/7 breakdown troubleshooting is dispatched immediately. Custom control panel fabrication, PLC/HMI programming, and Factory Acceptance Testing (FAT) typically take 2 to 6 weeks depending on component lead times and site commissioning windows."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding relative">
      <div className="container-custom relative z-10">
        <div className="faq-header scroll-reveal">
          <span className="cyber-badge mb-4">&gt;&gt; Knowledge Base</span>
          <h2 className="section-title">Frequently Asked <span className="glow-text-cyan">Questions</span></h2>
          <p className="faq-subtitle">
            Common inquiries about our industrial automation, PLC, and engineering services.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="glass-card faq-card scroll-reveal"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <button 
                  className="faq-button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <h3>{faq.question}</h3>
                  <ChevronDown 
                    className={`faq-chevron ${isOpen ? 'open' : ''}`} 
                    size={24}
                  />
                </button>
                <div className={`faq-answer-container ${isOpen ? 'open' : ''}`}>
                  <p className="faq-answer">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
