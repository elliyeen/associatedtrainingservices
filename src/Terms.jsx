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
    title: 'Acceptance of Terms',
    body: [
      'By accessing or using the Associated Training Services website, submitting an inquiry, or enrolling in any program, you agree to be bound by these Terms of Service. If you do not agree, please do not use this website or submit any enrollment materials.',
    ],
  },
  {
    title: 'Programs and Enrollment',
    body: [
      'Associated Training Services offers vocational training programs in heavy equipment operation, crane operation, truck driving, and related fields. Program availability, schedules, fees, and admission requirements are subject to change without notice.',
      'Submission of an enrollment inquiry does not constitute acceptance into any program. Enrollment is not confirmed until you have received written confirmation from ATS and completed all required documentation, including payment or verified VA benefit certification.',
    ],
  },
  {
    title: 'Tuition, Fees, and Payment',
    body: [
      'Tuition and fees for each program are disclosed during the enrollment process. Payment is due according to the schedule outlined in your enrollment agreement. ATS accepts payment by check, money order, credit card, or approved VA/GI Bill® benefits.',
      'Students paying via VA education benefits are subject to federal VA timelines and certification requirements. ATS is not responsible for delays in VA benefit processing.',
    ],
  },
  {
    title: 'Cancellation and Refund Policy',
    body: [
      'Students who withdraw before the program start date will receive a full refund of tuition paid, less any non-refundable registration fee disclosed at enrollment.',
      'Students who withdraw after a program begins are subject to a prorated refund schedule based on the number of scheduled training days completed. The specific refund schedule applicable to your program will be provided in your enrollment agreement.',
      'All refund requests must be submitted in writing to admissions@operator-school.com or by mail to 7132 Elder Lane, Sun Prairie, WI 53590.',
    ],
  },
  {
    title: 'GI Bill® and VA Benefits',
    body: [
      'Associated Training Services is approved for GI Bill® education benefits including Chapters 30, 31, 33, and 35. GI Bill® benefit amounts are determined entirely by the U.S. Department of Veterans Affairs and are subject to VA eligibility verification.',
      'GI Bill® is a registered trademark of the U.S. Department of Veterans Affairs. Use of this trademark does not imply endorsement by the VA or the U.S. government.',
    ],
  },
  {
    title: 'No Guarantee of Employment',
    body: [
      'ATS provides lifetime job placement assistance as a service to graduates. This service includes referrals, resume support, and employer connections. However, ATS does not guarantee employment, a specific salary level, or the availability of any particular job upon program completion.',
      'Salary ranges referenced on this website are estimates based on industry data and are provided for informational purposes only. Actual compensation will vary based on employer, location, experience, and market conditions.',
    ],
  },
  {
    title: 'Intellectual Property',
    body: [
      'All content on this website — including text, images, logos, program descriptions, and design — is the property of Associated Training Services or its licensors and is protected by applicable copyright and trademark law.',
      'You may not reproduce, distribute, or create derivative works from any content on this website without prior written permission from ATS.',
    ],
  },
  {
    title: 'Limitation of Liability',
    body: [
      'To the maximum extent permitted by applicable law, Associated Training Services shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website, your enrollment, or your participation in any ATS program.',
      'Our total liability to you for any claim arising out of or relating to these Terms shall not exceed the total tuition fees paid by you to ATS for the program giving rise to the claim.',
    ],
  },
  {
    title: 'Governing Law',
    body: [
      'These Terms of Service are governed by the laws of the State of Wisconsin, without regard to its conflict of law provisions. Any dispute arising under these Terms shall be resolved in the state or federal courts located in Dane County, Wisconsin.',
    ],
  },
  {
    title: 'Changes to These Terms',
    body: [
      'We reserve the right to update these Terms of Service at any time. Changes take effect when posted to this page. Continued use of the website or enrollment in any ATS program after changes are posted constitutes acceptance of the revised Terms.',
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

export default function Terms({ onBack, onNavigate }) {
  useSEO({
    title: 'Terms of Service — Associated Training Services',
    description: 'Terms of Service for Associated Training Services. Enrollment terms, tuition, refund policy, and GI Bill conditions.',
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
          TERMS OF<br />SERVICE
        </h1>

        <p style={{ fontFamily: T.font, fontSize: 12, color: T.dim, marginBottom: 56, letterSpacing: '0.04em' }}>
          Last updated: January 1, 2026
        </p>

        <p style={{ fontFamily: T.font, fontSize: 16, color: T.text, lineHeight: 1.8, margin: '0 0 56px', maxWidth: 640 }}>
          These Terms of Service govern your use of the Associated Training Services website and your enrollment in any ATS program. Please read them carefully before submitting any inquiry or enrollment application.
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
              <button type="button" className="ats-legal-foot-link active">Terms of Service</button>
              <button type="button" onClick={() => onNavigate('accessibility')} className="ats-legal-foot-link">Accessibility</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
