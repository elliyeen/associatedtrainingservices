import React from 'react';
import { useSEO } from './useSEO';

const T = {
  bg:      '#FAFAF8',
  surface: '#F2F1EE',
  rule:    'rgba(0,0,0,0.08)',
  muted:   'rgba(0,0,0,0.42)',
  dim:     'rgba(0,0,0,0.28)',
  text:    'rgba(0,0,0,0.78)',
  dark:    '#1a1814',
  accent:  '#FFC72C',
  display: "'Noto Sans', sans-serif",
  font:    "'Noto Sans', sans-serif",
};

const HISTORY = [
  {
    year: '1959',
    headline: 'The Foundation',
    body: 'Robert Klabacka started the National Institute for Concrete Construction. His founding principles — Quality, Integrity, and Pride — became the motto that has driven the organization ever since.',
  },
  {
    year: '1963',
    headline: 'Diesel Truck Driver Training School',
    body: 'Robert opened the Diesel Truck Driver Training School on eighty acres of land about ten miles from Madison, Wisconsin. The organization still maintains its primary office and training facilities at this location.',
  },
  {
    year: '1996',
    headline: 'Associated Training Services',
    body: 'ATS was founded as an affiliate of Diesel Truck Driver Training School. Since its inception, ATS has expanded its course offerings and become a nationally recognized school.',
  },
];

const PRINCIPLES = ['Quality', 'Integrity', 'Pride'];

const BASE = import.meta.env.BASE_URL;

export default function About({ onBack, onNavigate }) {
  useSEO({
    title: 'About ATS — Family-Owned Equipment Training School Since 1959',
    description: 'Associated Training Services was founded in 1959 by Robert Klabacka. Family owned and operated for 65+ years. Quality, integrity, and pride — the ATS motto.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': 'https://www.operator-school.com/#about',
      name: 'About Associated Training Services',
      description: 'Associated Training Services has provided vocational training since 1959. Family owned, GI Bill approved, and operated on an 80-acre campus in Sun Prairie, Wisconsin.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.operator-school.com/' },
          { '@type': 'ListItem', position: 2, name: 'About' },
        ],
      },
    },
  });

  return (
    <div style={{ minHeight: '100vh', background: T.bg, color: T.dark }}>
      <style>{`
        * { box-sizing: border-box; }

        .ats-about-stats { display: grid; grid-template-columns: repeat(4, 1fr); }
        .ats-hist-item   { display: grid; grid-template-columns: 120px 1fr; gap: 0 40px; }
        .ats-about-pad   { padding: 64px 28px 100px; }
        .ats-about-nav   { padding: 14px 28px; }

        @media (max-width: 700px) {
          .ats-about-nav   { padding: 12px 20px !important; }
          .ats-about-pad   { padding: 48px 20px 72px !important; }
          .ats-about-stats { grid-template-columns: 1fr 1fr !important; }
          .ats-hist-item   { grid-template-columns: 1fr !important; gap: 8px 0 !important; }
        }
      `}</style>

      {/* Nav */}
      <nav aria-label="Page navigation" className="ats-about-nav" style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(250,250,248,0.96)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderBottom: `1px solid ${T.rule}`, padding: '14px 28px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: T.font, fontSize: 12, color: T.muted, background: 'none', border: 'none', cursor: 'pointer', padding: 0, letterSpacing: '0.06em' }}>
            <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            Back
          </button>
          <img src={`${BASE}logo.png`} alt="ATS" style={{ height: 36, width: 36, objectFit: 'contain' }} />
          <a href="tel:8003837364" style={{ fontFamily: T.font, fontWeight: 500, fontSize: 12, color: T.dark, textDecoration: 'none', letterSpacing: '0.06em' }}>
            (800) 383-7364
          </a>
        </div>
      </nav>

      <main id="main-content">
      <div className="ats-about-pad" style={{ maxWidth: 800, margin: '0 auto', padding: '64px 28px 100px' }}>

        {/* Page label */}
        <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>About</p>

        {/* Hero headline */}
        <h1 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.8rem, 5vw, 4rem)', color: T.dark, lineHeight: 0.92, letterSpacing: '-0.01em', margin: '0 0 48px' }}>
          ASSOCIATED<br />
          <span style={{ color: T.accent, WebkitTextStroke: '0px' }}>TRAINING</span><br />
          SERVICES
        </h1>

        {/* Founding principles */}
        <div style={{ borderTop: `1px solid ${T.rule}`, borderBottom: `1px solid ${T.rule}`, padding: '28px 0', marginBottom: 64, display: 'flex', alignItems: 'center', gap: 0 }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.18em', textTransform: 'uppercase', marginRight: 36, flexShrink: 0 }}>Our Motto</p>
          <div style={{ display: 'flex', gap: 0, flex: 1 }}>
            {PRINCIPLES.map((p, i) => (
              <div key={p} style={{ flex: 1, borderLeft: i > 0 ? `1px solid ${T.rule}` : 'none', paddingRight: 24, paddingLeft: i > 0 ? 24 : 0 }}>
                <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)', color: T.dark, letterSpacing: '-0.01em', margin: 0, lineHeight: 1 }}>
                  {p.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* School History */}
        <section style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 32 }}>School History</p>

          {HISTORY.map((item, i) => (
            <div key={item.year} className="ats-hist-item" style={{ paddingBottom: 40, marginBottom: 40, borderBottom: i < HISTORY.length - 1 ? `1px solid ${T.rule}` : 'none' }}>
              {/* Year as typographic hero */}
              <div style={{ paddingTop: 4 }}>
                <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 42, color: T.accent, lineHeight: 1, margin: '0 0 6px', letterSpacing: '-0.02em' }}>{item.year}</p>
                <div style={{ width: 24, height: 1, background: T.rule }} />
              </div>
              <div>
                <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 22, color: T.dark, letterSpacing: '-0.01em', lineHeight: 1.1, margin: '0 0 12px' }}>
                  {item.headline.toUpperCase()}
                </h2>
                <p style={{ fontFamily: T.font, fontSize: 15, color: T.text, lineHeight: 1.8, margin: 0 }}>{item.body}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Family legacy */}
        <section style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>Family Legacy</p>
          <div style={{ borderLeft: `3px solid ${T.accent}`, paddingLeft: 24 }}>
            <p style={{ fontFamily: T.font, fontSize: 16, color: T.text, lineHeight: 1.8, margin: 0 }}>
              Robert's three sons have carried on the family tradition of offering high quality, vocational training programs in a variety of different industries and subjects. The organization remains family owned and operated — the same ownership for over sixty-five years.
            </p>
          </div>
        </section>

        {/* Mission Statement */}
        <section style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>Mission Statement</p>
          <div style={{ borderTop: `1px solid ${T.rule}`, paddingTop: 28 }}>
            <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.4rem, 3.5vw, 2rem)', color: T.dark, lineHeight: 1.3, letterSpacing: '-0.01em', margin: '0 0 20px' }}>
              TO BE THE LEADER IN THE VOCATIONAL TRAINING INDUSTRY.
            </p>
            <p style={{ fontFamily: T.font, fontSize: 15, color: T.text, lineHeight: 1.8, margin: 0, maxWidth: 620 }}>
              By offering a variety of skills-oriented training programs in heavy equipment operation, crane operation, truck driving, safety, and the construction trades — while maintaining the highest standards of quality and integrity.
            </p>
          </div>
        </section>

        {/* Fast facts strip */}
        <div className="ats-about-stats" style={{ borderTop: `1px solid ${T.rule}`, borderBottom: `1px solid ${T.rule}` }}>
          {[
            { v: '1959',   l: 'Founded' },
            { v: '65+',    l: 'Years in Operation' },
            { v: '100%',   l: 'GI Bill Approved' },
            { v: 'Family', l: 'Owned & Operated' },
          ].map((s, i) => (
            <div key={s.l} style={{ padding: '24px 20px', borderRight: i < 3 ? `1px solid ${T.rule}` : 'none' }}>
              <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 28, color: T.dark, lineHeight: 1, margin: '0 0 6px', letterSpacing: '-0.02em' }}>{s.v}</p>
              <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, textTransform: 'uppercase', letterSpacing: '0.14em', margin: 0 }}>{s.l}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 56, display: 'flex', gap: 12, alignItems: 'center' }}>
          <button type="button" onClick={onBack} style={{ fontFamily: T.display, fontWeight: 800, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '14px 32px', background: T.dark, color: '#fff', border: 'none', cursor: 'pointer' }}>
            View Programs &rarr;
          </button>
          <a href="tel:8003837364" style={{ fontFamily: T.font, fontSize: 13, color: T.muted, textDecoration: 'none', letterSpacing: '0.04em' }}>
            or call (800) 383-7364
          </a>
        </div>

      </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${T.rule}`, padding: '24px 28px', background: T.surface }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: T.font, fontSize: 11, color: T.dim, margin: 0 }}>
            &copy; 2026 Associated Training Services. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { label: 'Privacy Policy',   page: 'privacy' },
              { label: 'Terms of Service', page: 'terms' },
              { label: 'Accessibility',    page: 'accessibility' },
            ].map((l) => (
              <button type="button" key={l.page} onClick={() => onNavigate(l.page)}
                style={{ fontFamily: T.font, fontSize: 11, color: T.dim, background: 'none', border: 'none', cursor: 'pointer', padding: 0, transition: 'color .15s' }}
                onMouseEnter={(e) => e.currentTarget.style.color = T.dark}
                onMouseLeave={(e) => e.currentTarget.style.color = T.dim}
              >{l.label}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
