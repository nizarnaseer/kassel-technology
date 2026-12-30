import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Hero from './Hero';
import TrustStrip from './TrustStrip';
import About from './About';
import Services from './Services';
import Projects from './Projects';
import FAQ from './FAQ';
import Contact from './Contact';

export default function Home({ team, projects, addMessage }) {
  const location = useLocation();
  const [contactPrefill, setContactPrefill] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    if (location.state?.prefill) {
      setContactPrefill({ ...location.state.prefill, _ts: Date.now() });
      setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    }
  }, [location.state]);

  const handleRequestQuote = (prefill) => {
    setContactPrefill({ ...prefill, _ts: Date.now() });
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Kassel Technology | PLC, Robotics &amp; Automation Malaysia</title>
        <meta name="description" content="Best industrial automation company in Malaysia. Trusted PLC, robotics &amp; SCADA system integrators, control panel wiring &amp; breakdown support." />
        <link rel="canonical" href="https://www.kasseltech.com/" />
      </Helmet>
      <div className="scroll-reveal"><Hero /></div>
      <div className="scroll-reveal"><TrustStrip /></div>
      <div className="scroll-reveal"><About team={team} /></div>
      <div className="scroll-reveal"><Services onRequestQuote={handleRequestQuote} /></div>
      <div className="scroll-reveal"><Projects projects={projects} /></div>
      <div className="scroll-reveal"><FAQ /></div>
      <div className="scroll-reveal"><Contact addMessage={addMessage} prefill={contactPrefill} /></div>
    </>
  );
}
