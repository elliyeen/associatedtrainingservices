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
    title: 'Information We Collect',
    body: [
      'When you submit an inquiry, enrollment form, or contact request on our website, we collect the following information: full name, email address, phone number, and program of interest.',
      'We also collect standard technical data automatically — including IP address, browser type, device type, referring URL, and pages visited — through analytics tools to help us understand how visitors use our site.',
    ],
  },
  {
    title: 'How We Use Your Information',
    body: [
      'We use the information you provide to respond to your inquiry, deliver program details and pricing, process enrollment applications, and follow up regarding your status as a prospective or enrolled student.',
      'We may use your contact information to send program updates, training schedules, or relevant offers from Associated Training Services. You may opt out of marketing communications at any time by replying to any email with "Unsubscribe" or by calling (800) 383-7364.',
      'We do not sell, rent, or trade your personal information to any third party. We do not share your data with advertisers.',
    ],
  },
  {
    title: 'VA and GI Bill® Data',
    body: [
      'If you apply for VA education benefits in connection with enrollment at Associated Training Services, certain data may be shared with the U.S. Department of Veterans Affairs as required by law for certification and benefit administration. This sharing is governed by federal law and VA policy.',
    ],
  },
  {
    title: 'Cookies and Analytics',
    body: [
      'Our website uses cookies — small text files stored on your browser — to maintain session state and gather aggregate analytics. We use analytics data to improve site performance and understand visitor behavior. We do not use advertising cookies.',
      'You may disable cookies in your browser settings. Disabling cookies will not prevent you from using the site but may affect some functionality.',
    ],
  },
  {
    title: 'Data Retention',
    body: [
      'Inquiry and enrollment data is retained for the duration of your enrollment and for a minimum of seven years thereafter, consistent with federal vocational school recordkeeping requirements. Marketing opt-out records are retained indefinitely.',
    ],
  },
  {
    title: 'Your Rights',
    body: [
      'You may request access to, correction of, or deletion of your personal data at any time by contacting us at the address below. We will respond within 30 days. Please note that we may be required to retain certain records by law regardless of a deletion request.',
    ],
  },
  {
    title: 'Children\'s Privacy',
    body: [
      'Our website and programs are not directed at individuals under the age of 16. We do not knowingly collect personal information from anyone under 16. If you believe we have inadvertently collected such information, please contact us immediately.',
    ],
  },
  {
    title: 'Changes to This Policy',
    body: [
      'We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of this page. Continued use of the website after changes are posted constitutes acceptance of the revised policy.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'Associated Training Services\n7132 Elder Lane\nSun Prairie, WI 53590',
      'Phone: (800) 383-7364\nEmail: admissions@operator-school.com',
    ],
  },
];

const BASE = import.meta.env.BASE_URL;

export default function Privacy({ onBack, onNavigate }) {
  useSEO({
    title: 'Privacy Policy — Associated Training Services',
    description: 'Privacy Policy for Associated Training Services. How we collect, use, and protect your information.',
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
          PRIVACY<br />POLICY
        </h1>

        <p style={{ fontFamily: T.font, fontSize: 12, color: T.dim, marginBottom: 56, letterSpacing: '0.04em' }}>
          Last updated: January 1, 2026
        </p>

        <p style={{ fontFamily: T.font, fontSize: 16, color: T.text, lineHeight: 1.8, margin: '0 0 56px', maxWidth: 640 }}>
          Associated Training Services ("ATS," "we," "our," or "us") operates the website at operator-school.com. This Privacy Policy describes how we collect, use, and protect the information you provide when you interact with our website or apply for enrollment.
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
              <button type="button" className="ats-legal-foot-link active">Privacy Policy</button>
              <button type="button" onClick={() => onNavigate('terms')} className="ats-legal-foot-link">Terms of Service</button>
              <button type="button" onClick={() => onNavigate('accessibility')} className="ats-legal-foot-link">Accessibility</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
