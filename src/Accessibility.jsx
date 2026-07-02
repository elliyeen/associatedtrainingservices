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

const SECTIONS = [
  {
    title: 'Our Commitment',
    body: [
      'Associated Training Services is committed to ensuring that our website is accessible to all users, including veterans and students with disabilities. We work to meet the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA as our standard.',
      'Accessibility is an ongoing effort. We regularly review our website and update our practices to improve the experience for all visitors.',
    ],
  },
  {
    title: 'Standards We Follow',
    body: [
      'Our website aims to conform to WCAG 2.1 Level AA. These guidelines are organized around four principles: Perceivable, Operable, Understandable, and Robust. Specifically, we work to ensure:',
      '— All images include descriptive alternative text.\n— Color is not used as the sole means of conveying information.\n— All interactive elements are keyboard-navigable.\n— Page headings and document structure are logical and consistent.\n— Form fields include visible labels and accessible error messages.\n— Text maintains sufficient contrast against its background.\n— No content flashes more than three times per second.',
    ],
  },
  {
    title: 'Known Limitations',
    body: [
      'While we strive for full WCAG 2.1 AA conformance, some areas of the site may not yet fully meet this standard. We are actively working to address these gaps. If you encounter a specific barrier, please contact us using the information below and we will respond within five business days.',
    ],
  },
  {
    title: 'Assistive Technology',
    body: [
      'Our website is designed to be compatible with current versions of common assistive technologies, including screen readers (NVDA, JAWS, VoiceOver), keyboard-only navigation, and browser zoom up to 200%.',
      'For the best experience, we recommend using a current version of Chrome, Firefox, Safari, or Edge with your preferred assistive technology.',
    ],
  },
  {
    title: 'Accommodations for Enrolled Students',
    body: [
      'Associated Training Services is committed to providing reasonable accommodations for students with disabilities during training. If you require accommodations related to a disability for any ATS program, please notify our admissions team at the time of enrollment or as early as possible.',
      'Accommodation requests are reviewed individually and handled in accordance with applicable federal and state law, including the Americans with Disabilities Act (ADA) and Section 504 of the Rehabilitation Act.',
    ],
  },
  {
    title: 'Report an Accessibility Issue',
    body: [
      'If you encounter any content on our website that is not accessible to you, or if you need any materials provided in an accessible alternative format, please contact us. We take all accessibility feedback seriously and will work to resolve issues promptly.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'Associated Training Services\n7132 Elder Lane\nSun Prairie, WI 53590',
      'Phone: (800) 383-7364\nEmail: admissions@operator-school.com',
      'When reporting an accessibility issue, please describe the specific page or feature, the nature of the barrier, and the assistive technology or browser you are using. This helps us respond more quickly.',
    ],
  },
];

const BASE = import.meta.env.BASE_URL;

export default function Accessibility({ onBack, onNavigate }) {
  useSEO({
    title: 'Accessibility Statement — Associated Training Services',
    description: 'Accessibility Statement for Associated Training Services. WCAG 2.1 AA commitment, assistive technology support, and accommodation contact information.',
    noindex: true,
  });

  return (
    <div style={{ minHeight: '100vh', background: T.bg, color: T.dark }}>
      <style>{`
        * { box-sizing: border-box; }
        .ats-legal-nav { padding: 14px 28px; }
        .ats-legal-pad { padding: 64px 28px 100px; }
        @media (max-width: 700px) {
          .ats-legal-nav { padding: 12px 20px !important; }
          .ats-legal-pad { padding: 48px 20px 72px !important; }
        }
        .ats-legal-foot-link {
          font-family: ${T.font}; font-size: 11px; color: ${T.dim};
          background: none; border: none; cursor: pointer; padding: 0;
          text-decoration: none; transition: color .15s;
        }
        .ats-legal-foot-link:hover { color: ${T.dark}; }
        .ats-legal-foot-link.active { color: ${T.dark}; font-weight: 700; }
      `}</style>

      {/* Nav */}
      <nav aria-label="Page navigation" className="ats-legal-nav" style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(250,250,248,0.96)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderBottom: `1px solid ${T.rule}` }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: T.font, fontSize: 12, color: T.muted, background: 'none', border: 'none', cursor: 'pointer', padding: 0, letterSpacing: '0.06em' }}>
            <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            Back
          </button>
          <img src={`${BASE}logo.png`} alt="ATS" style={{ height: 36, width: 36, objectFit: 'contain' }}
            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
          />
          <span style={{ display: 'none', fontFamily: T.display, fontWeight: 800, fontSize: 16, color: T.dark }}>ATS</span>
          <a href="tel:8003837364" style={{ fontFamily: T.font, fontWeight: 500, fontSize: 12, color: T.dark, textDecoration: 'none', letterSpacing: '0.06em' }}>
            (800) 383-7364
          </a>
        </div>
      </nav>

      <main id="main-content">
      {/* Content */}
      <div className="ats-legal-pad" style={{ maxWidth: 800, margin: '0 auto' }}>

        <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>Legal</p>

        <h1 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.8rem, 5vw, 3.6rem)', color: T.dark, lineHeight: 0.92, letterSpacing: '-0.01em', margin: '0 0 16px' }}>
          ACCESSIBILITY<br />STATEMENT
        </h1>

        <p style={{ fontFamily: T.font, fontSize: 12, color: T.dim, marginBottom: 56, letterSpacing: '0.04em' }}>
          Last updated: January 1, 2026
        </p>

        <p style={{ fontFamily: T.font, fontSize: 16, color: T.text, lineHeight: 1.8, margin: '0 0 56px', maxWidth: 640 }}>
          Associated Training Services believes that everyone deserves access to career training information. We are committed to making our website accessible to all users — including veterans with service-connected disabilities, individuals with visual or motor impairments, and anyone who relies on assistive technology.
        </p>

        {SECTIONS.map((section, i) => (
          <section key={section.title} style={{ marginBottom: 48, paddingBottom: 48, borderBottom: i < SECTIONS.length - 1 ? `1px solid ${T.rule}` : 'none' }}>
            <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 20, color: T.dark, letterSpacing: '-0.01em', margin: '0 0 16px' }}>
              {section.title.toUpperCase()}
            </h2>
            {section.body.map((para, j) => (
              <p key={j} style={{ fontFamily: T.font, fontSize: 15, color: T.text, lineHeight: 1.8, margin: j < section.body.length - 1 ? '0 0 16px' : 0, whiteSpace: 'pre-line' }}>
                {para}
              </p>
            ))}
          </section>
        ))}

      </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${T.rule}`, padding: '24px 28px', background: T.surface }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ fontFamily: T.font, fontSize: 11, color: T.dim, margin: 0 }}>
              &copy; 2026 Associated Training Services. All rights reserved.
            </p>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              <button type="button" onClick={() => onNavigate('privacy')} className="ats-legal-foot-link">Privacy Policy</button>
              <button type="button" onClick={() => onNavigate('terms')} className="ats-legal-foot-link">Terms of Service</button>
              <button type="button" className="ats-legal-foot-link active">Accessibility</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
