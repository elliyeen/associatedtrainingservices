import React, { useState, useEffect } from 'react';
import { useSEO } from './useSEO';

const T = {
  bg:      '#FAFAFA',
  surface: '#FFFFFF',
  border:  'rgba(26,26,26,0.12)',
  rule:    'rgba(26,26,26,0.08)',
  text:    '#1A1A1A',
  muted:   'rgba(26,26,26,0.52)',
  dim:     'rgba(26,26,26,0.32)',
  dark:    '#1C1917',
  accent:  '#FFC72C',
  display: "'Noto Sans', sans-serif",
  font:    "'Noto Sans', sans-serif",
};

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const REQUIREMENTS = [
  'Minimum three years of hands-on field experience',
  'Crane operators must hold current NCCCO certification',
  'Strong attitude toward teaching and classroom instruction',
  'Ability to travel approximately one week per month',
];

const BENEFITS = [
  'Excellent starting wages and increased earning potential',
  'Profit Sharing',
  'Full benefit package: medical, dental, vacation pay, personal leave pay',
  '401K with company match',
  'Family company with the same ownership for over fifty years',
  'Satisfaction of teaching and mentoring others',
  'Interesting and challenging work environment',
  'Equal opportunity employer',
];

const BASE = import.meta.env.BASE_URL;

export default function Hiring({ onBack, onNavigate }) {
  const [form, setForm]           = useState({ firstName: '', lastName: '', city: '', state: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  useReveal();

  useSEO({
    title: 'Hire Equipment Operators — ATS Job Placement & Instructor Careers',
    description: 'Hire certified heavy equipment operators, crane operators, and CDL drivers from ATS. Lifetime placement support. Also hiring experienced instructors — apply online.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://www.operator-school.com/#hiring',
      name: 'Hire Operators & Instructor Careers — Associated Training Services',
      description: 'Connect with certified ATS graduates for heavy equipment, crane, and CDL roles. ATS also accepts applications from experienced equipment operators interested in teaching.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.operator-school.com/' },
          { '@type': 'ListItem', position: 2, name: 'Hire Instructors' },
        ],
      },
    },
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div style={{ background: T.bg, color: T.text, fontFamily: T.font }}>
      <style>{`
        body { background: ${T.bg} !important; }

        [data-reveal] {
          opacity: 0; transform: translateY(24px);
          transition: opacity .6s cubic-bezier(.22,1,.36,1), transform .6s cubic-bezier(.22,1,.36,1);
        }
        [data-reveal].revealed { opacity: 1; transform: none; }
        [data-delay="1"] { transition-delay: .08s; }
        [data-delay="2"] { transition-delay: .16s; }
        [data-delay="3"] { transition-delay: .24s; }
        [data-delay="4"] { transition-delay: .32s; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: none; }
        }
        .hero-l1 { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .15s both; }
        .hero-l2 { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .28s both; }
        .hero-l3 { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .40s both; }
        .hero-body { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .50s both; }
        .hero-cta  { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .60s both; }

        .hire-nav-back { color: ${T.muted}; transition: color .2s; display: flex; align-items: center; gap: 6px; background: none; border: none; cursor: pointer; font-family: ${T.font}; font-size: 12px; letter-spacing: .06em; padding: 0; }
        .hire-nav-back:hover { color: ${T.text}; }

        .req-item, .ben-item {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 16px 0; border-bottom: 1px solid ${T.rule};
          transition: background .15s;
        }
        .req-item:last-child, .ben-item:last-child { border-bottom: none; }

        .btn-dark-hire {
          font-family: ${T.display}; font-weight: 800; font-size: 13px;
          letter-spacing: .14em; text-transform: uppercase;
          padding: 15px 40px; background: ${T.dark}; color: #fff;
          border: none; cursor: pointer;
          transition: transform .2s cubic-bezier(.22,1,.36,1), box-shadow .2s, background .2s;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .btn-dark-hire:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(28,25,23,.24); background: #2e2b27; }
        .btn-dark-hire:active { transform: scale(.98); }

        .btn-yellow-hire {
          font-family: ${T.display}; font-weight: 800; font-size: 13px;
          letter-spacing: .14em; text-transform: uppercase;
          padding: 15px 40px; background: ${T.accent}; color: ${T.dark};
          border: none; cursor: pointer; width: 100%;
          transition: transform .2s cubic-bezier(.22,1,.36,1), box-shadow .2s;
        }
        .btn-yellow-hire:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(255,199,44,.40); }
        .btn-yellow-hire:active { transform: scale(.98); }

        .hire-field {
          width: 100%; background: ${T.surface};
          border: none; border-bottom: 1.5px solid ${T.border};
          color: ${T.text}; font-family: ${T.font}; font-size: 15px;
          padding: 10px 0; outline: none; border-radius: 0;
          transition: border-color .2s;
        }
        .hire-field:focus { border-bottom-color: ${T.dark}; }
        .hire-field::placeholder { color: ${T.dim}; }
        .hire-label {
          display: block; font-family: ${T.font}; font-size: 10px;
          letter-spacing: .18em; text-transform: uppercase; color: ${T.dim};
          margin-bottom: 6px; transition: color .2s;
        }
        .hire-field-wrap:focus-within .hire-label { color: ${T.dark}; }

        /* ── Responsive grids ── */
        .hire-two-col     { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
        .hire-two-col-job { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
        .hire-name-grid   { display: grid; grid-template-columns: 1fr 1fr; gap: 0 32px; }
        .hire-city-grid   { display: grid; grid-template-columns: 2fr 1fr; gap: 0 32px; }

        @media (max-width: 768px) {
          .hire-nav-inner   { padding: 0 20px !important; }
          .hire-hero-pad    { padding: 60px 20px 72px !important; }
          .hire-section     { padding: 60px 20px !important; }
          .hire-two-col     { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hire-two-col-job { grid-template-columns: 1fr !important; gap: 0 !important; }
          .hire-name-grid   { grid-template-columns: 1fr !important; }
          .hire-city-grid   { grid-template-columns: 1fr !important; }
          .btn-dark-hire    { width: 100%; justify-content: center !important; }
          .btn-yellow-hire  { font-size: 13px; }
        }
      `}</style>

      {/* ── Nav ──────────────────────────────────────────────── */}
      <nav aria-label="Page navigation" style={{ position: 'sticky', top: 0, zIndex: 50, background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div className="hire-nav-inner" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button type="button" onClick={onBack} className="hire-nav-back">
            <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            Back
          </button>
          <a href="#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src={`${BASE}logo.png`} alt="ATS" style={{ height: 40, width: 40, objectFit: 'contain' }}
              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
            />
            <span style={{ display: 'none', alignItems: 'center', background: T.dark, color: '#fff', fontFamily: T.display, fontWeight: 800, fontSize: 16, padding: '4px 10px' }}>ATS</span>
          </a>
          <a href="#apply" className="btn-dark-hire" style={{ padding: '10px 24px', fontSize: 11 }}>Apply Now →</a>
        </div>
      </nav>

      <main id="main-content">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hire-hero-pad" style={{ background: T.dark, minHeight: '80vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '80px 32px' }}>
        {/* Subtle texture */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 60% at 80% 50%, rgba(255,199,44,0.04) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: 0, right: 0, fontFamily: T.display, fontWeight: 800, fontSize: '22vw', color: 'rgba(255,255,255,0.018)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>ATS</div>

        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          <p className="hero-l1" style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.accent, fontWeight: 700, marginBottom: 20 }}>
            Careers at ATS · Sun Prairie, WI
          </p>
          <h1 style={{ margin: '0 0 28px' }}>
            <span className="hero-l2" style={{ display: 'block', fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.8rem, 5vw, 4.5rem)', color: '#fff', lineHeight: 0.9, letterSpacing: '-0.01em' }}>WORK FOR</span>
            <span className="hero-l3" style={{ display: 'block', fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.8rem, 5vw, 4.5rem)', color: T.accent, lineHeight: 0.9, letterSpacing: '-0.01em' }}>A GREAT COMPANY.</span>
          </h1>
          <p className="hero-body" style={{ fontFamily: T.font, fontSize: 17, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, margin: '0 0 40px', maxWidth: 560 }}>
            Associated Training Services has been a family-owned company since 1959.
            Our employees are the key to over fifty years of success — and we treat them that way.
          </p>
          <div className="hero-cta" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#opening" className="btn-dark-hire" style={{ background: T.accent, color: T.dark }}>View Opening</a>
            <a href="#apply" className="btn-dark-hire" style={{ background: 'none', border: '1.5px solid rgba(255,255,255,0.25)', color: '#fff' }}>Apply Now →</a>
          </div>
        </div>
      </section>

      {/* ── Philosophy ───────────────────────────────────────── */}
      <section className="hire-section" style={{ background: T.surface, padding: '88px 32px', borderBottom: `1px solid ${T.rule}` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="hire-two-col">
          <div data-reveal>
            <p style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.muted, fontWeight: 700, marginBottom: 16 }}>Our Philosophy</p>
            <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)', color: T.text, lineHeight: 0.95, letterSpacing: '-0.01em', margin: '0 0 28px' }}>
              EMPLOYEES MAKE<br/>A BUSINESS SUCCESSFUL.
            </h2>
            <p style={{ fontFamily: T.font, fontSize: 16, color: T.muted, lineHeight: 1.8, margin: '0 0 20px' }}>
              Do you want to work for an employee friendly company? Associated Training Services has been a family owned company since 1959. What is the key to this success for over fifty years?
            </p>
            <p style={{ fontFamily: T.font, fontSize: 16, color: T.muted, lineHeight: 1.8, margin: '0 0 20px' }}>
              <strong style={{ color: T.text }}>Answer: Our employees.</strong> ATS has always understood that employees make a business successful or not. The owners of ATS have always treated their employees with the utmost respect, offered excellent pay and benefit packages, and created a work environment that is comfortable, pleasant and rewarding.
            </p>
            <p style={{ fontFamily: T.font, fontSize: 16, color: T.muted, lineHeight: 1.8, margin: 0 }}>
              If you're looking for a great place to work and a highly rewarding career, apply to become an instructor at Associated Training Services.
            </p>
          </div>

          {/* Stats grid */}
          <div data-reveal data-delay="2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: `1px solid ${T.border}`, borderLeft: `1px solid ${T.border}` }}>
            {[
              { v: '1959',   l: 'Founded' },
              { v: '65+',    l: 'Years in Business' },
              { v: 'Family', l: 'Owned & Operated' },
              { v: '100%',   l: 'GI Bill® Approved' },
            ].map((s) => (
              <div key={s.l} style={{ padding: '36px 32px', borderBottom: `1px solid ${T.border}`, borderRight: `1px solid ${T.border}` }}>
                <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 42, color: T.text, lineHeight: 1, margin: '0 0 8px', letterSpacing: '-0.02em' }}>{s.v}</p>
                <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, textTransform: 'uppercase', letterSpacing: '0.18em', margin: 0 }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* ── Job Opening ──────────────────────────────────────── */}
      <section id="opening" className="hire-section" style={{ background: T.bg, padding: '88px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div data-reveal style={{ marginBottom: 56 }}>
            <p style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.muted, fontWeight: 700, marginBottom: 12 }}>Current Opening</p>
            <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)', color: T.text, lineHeight: 0.95, letterSpacing: '-0.01em', margin: '0 0 12px' }}>
              HEAVY EQUIPMENT, MOBILE CRANE<br/>&amp; TRUCK DRIVING INSTRUCTOR
            </h2>
            <p style={{ fontFamily: T.font, fontSize: 14, color: T.dim, margin: 0, letterSpacing: '0.04em' }}>Full-time · Sun Prairie, Wisconsin</p>
          </div>

          <div className="hire-two-col-job">

            {/* Requirements */}
            <div data-reveal data-delay="1">
              <p style={{ fontFamily: T.font, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.muted, fontWeight: 700, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ display: 'inline-block', width: 32, height: 1.5, background: T.text, flexShrink: 0 }} />
                Applicant Should Have
              </p>
              <ul style={{ listStyle: 'none' }}>
                {REQUIREMENTS.map((r, i) => (
                  <li key={i} className="req-item">
                    <span style={{ fontFamily: T.display, fontWeight: 800, fontSize: 16, color: T.accent, flexShrink: 0, lineHeight: 1.6 }}>→</span>
                    <span style={{ fontFamily: T.font, fontSize: 15, color: T.muted, lineHeight: 1.7 }}>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div data-reveal data-delay="2">
              <p style={{ fontFamily: T.font, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.muted, fontWeight: 700, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ display: 'inline-block', width: 32, height: 1.5, background: T.text, flexShrink: 0 }} />
                Why Work for ATS?
              </p>
              <ul style={{ listStyle: 'none' }}>
                {BENEFITS.map((b, i) => (
                  <li key={i} className="ben-item">
                    <span style={{ fontFamily: T.display, fontWeight: 800, fontSize: 14, color: T.accent, flexShrink: 0, lineHeight: 1.8 }}>✓</span>
                    <span style={{ fontFamily: T.font, fontSize: 15, color: T.muted, lineHeight: 1.7 }}>{b}</span>
                  </li>
                ))}
              </ul>
              <div data-reveal style={{ marginTop: 32, borderLeft: `3px solid ${T.accent}`, paddingLeft: 18 }}>
                <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: 6 }}>Starting Compensation</p>
                <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 22, color: T.text, lineHeight: 1, margin: 0 }}>Based on Experience</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Application Form ─────────────────────────────────── */}
      <section id="apply" className="hire-section" style={{ background: T.surface, padding: '88px 32px', borderTop: `1px solid ${T.rule}` }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div data-reveal style={{ marginBottom: 48 }}>
            <p style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.muted, fontWeight: 700, marginBottom: 12 }}>Apply Today</p>
            <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)', color: T.text, lineHeight: 0.95, letterSpacing: '-0.01em', margin: '0 0 12px' }}>
              START YOUR APPLICATION
            </h2>
            <p style={{ fontFamily: T.font, fontSize: 15, color: T.muted, lineHeight: 1.65, margin: 0 }}>
              Fill out the form below and a member of our team will be in touch.
            </p>
          </div>

          {submitted ? (
            <div data-reveal style={{ border: `1px solid ${T.border}`, padding: '56px 48px', textAlign: 'center' }}>
              <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 48, color: T.text, lineHeight: 1, margin: '0 0 16px', letterSpacing: '-0.01em' }}>THANK YOU.</p>
              <p style={{ fontFamily: T.font, fontSize: 16, color: T.muted, margin: '0 0 32px', lineHeight: 1.7 }}>
                Your application has been received.<br/>We'll be in touch shortly.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-dark-hire" style={{ margin: '0 auto' }}>
                Submit Another
              </button>
            </div>
          ) : (
            <form data-reveal onSubmit={handleSubmit}>
              <div className="hire-name-grid">
                {[
                  { label: 'First Name', name: 'firstName', type: 'text' },
                  { label: 'Last Name',  name: 'lastName',  type: 'text' },
                ].map((f) => (
                  <div key={f.name} className="hire-field-wrap" style={{ marginBottom: 28 }}>
                    <label htmlFor={`hire-${f.name}`} className="hire-label">{f.label} <span style={{ color: T.accent }}>*</span></label>
                    <input id={`hire-${f.name}`} type={f.type} name={f.name} required
                      value={form[f.name]} onChange={handleChange}
                      className="hire-field" />
                  </div>
                ))}
              </div>

              <div className="hire-city-grid">
                {[
                  { label: 'City',  name: 'city',  type: 'text' },
                  { label: 'State', name: 'state', type: 'text', maxLength: 2, placeholder: 'WI' },
                ].map((f) => (
                  <div key={f.name} className="hire-field-wrap" style={{ marginBottom: 28 }}>
                    <label htmlFor={`hire-${f.name}`} className="hire-label">{f.label} <span style={{ color: T.accent }}>*</span></label>
                    <input id={`hire-${f.name}`} type={f.type} name={f.name} required
                      maxLength={f.maxLength} placeholder={f.placeholder}
                      value={form[f.name]} onChange={handleChange}
                      className="hire-field" style={{ textTransform: f.name === 'state' ? 'uppercase' : 'none' }} />
                  </div>
                ))}
              </div>

              {[
                { label: 'Email',          name: 'email', type: 'email', placeholder: 'you@example.com' },
                { label: 'Contact Number', name: 'phone', type: 'tel',   placeholder: '(555) 555-5555' },
              ].map((f) => (
                <div key={f.name} className="hire-field-wrap" style={{ marginBottom: 28 }}>
                  <label htmlFor={`hire-${f.name}`} className="hire-label">{f.label} <span style={{ color: T.accent }}>*</span></label>
                  <input id={`hire-${f.name}`} type={f.type} name={f.name} required
                    placeholder={f.placeholder}
                    value={form[f.name]} onChange={handleChange}
                    className="hire-field" />
                </div>
              ))}

              <button type="submit" className="btn-yellow-hire" style={{ marginTop: 12 }}>
                Send Application →
              </button>
              <p style={{ fontFamily: T.font, fontSize: 11, color: T.dim, lineHeight: 1.7, marginTop: 20 }}>
                Associated Training Services is an equal opportunity employer. All qualified applicants will receive consideration for employment without regard to race, color, religion, sex, national origin, or protected veteran status.
              </p>
            </form>
          )}
        </div>
      </section>

      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer style={{ background: T.dark, borderTop: `1px solid ${T.rule}`, padding: '24px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: T.font, fontSize: 11, color: 'rgba(255,255,255,0.20)', margin: 0 }}>
            &copy; 2026 Associated Training Services. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <p style={{ fontFamily: T.font, fontSize: 11, color: 'rgba(255,255,255,0.15)', margin: 0 }}>
              GI Bill&reg; is a registered trademark of the U.S. Department of Veterans Affairs.
            </p>
            <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.12)' }} />
            {[
              { label: 'Privacy Policy',   page: 'privacy' },
              { label: 'Terms of Service', page: 'terms' },
              { label: 'Accessibility',    page: 'accessibility' },
            ].map((l) => (
              <button type="button" key={l.page} onClick={() => onNavigate(l.page)}
                style={{ fontFamily: T.font, fontSize: 11, color: 'rgba(255,255,255,0.30)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, transition: 'color .15s' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.70)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.30)'}
              >{l.label}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
