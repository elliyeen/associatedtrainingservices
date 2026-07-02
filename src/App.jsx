import React, { useState, useEffect } from 'react';
import Hiring from './Hiring';
import Onboard from './Onboard';
import About from './About';
import Privacy from './Privacy';
import Terms from './Terms';
import Accessibility from './Accessibility';
import { useSEO } from './useSEO';

const HOME_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is Associated Training Services approved for GI Bill benefits?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Associated Training Services is approved for GI Bill® education benefits including Chapters 30, 31, 33, and 35. ATS handles all benefits paperwork and provides free on-campus housing for veteran students.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does heavy equipment operator training take?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Heavy equipment operator programs at ATS run 3 to 6 weeks. Crane operator (NCCCO) programs run 4 to 8 weeks. Class-A CDL truck driving takes 4 weeks. All programs include lifetime job placement support.',
          },
        },
        {
          '@type': 'Question',
          name: 'What certifications can I earn at ATS?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ATS offers training for NCCCO crane operator certification, Class-A CDL licensure for commercial truck drivers, and heavy equipment operator certification covering bulldozers, excavators, scrapers, and dump trucks.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does ATS offer job placement assistance?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Every ATS graduate receives lifetime job placement support, including direct employer referrals, resume assistance, and industry connections nationwide.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where is Associated Training Services located?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Associated Training Services is located at 7132 Elder Lane, Sun Prairie, Wisconsin 53590. The school has operated at this location since the 1960s on an 80-acre training facility.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long has ATS been in business?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Associated Training Services has been training heavy equipment operators since 1959 — over 65 years. The school is family owned and operated and has trained more than 2,000 veterans.',
          },
        },
        {
          '@type': 'Question',
          name: 'What salary can I expect as a heavy equipment operator?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Heavy equipment operators typically earn $55,000–$78,000 per year. Crane operators earn $62,000–$85,000. CDL truck drivers earn $50,000–$70,000. Salaries vary by employer, location, and experience.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'ATS Training Programs',
      description: 'Vocational training programs at Associated Training Services',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'Course',
            name: 'Heavy Equipment Operator Training',
            description: 'Bulldozers, excavators, scrapers, dump trucks. Direct access to construction sites nationwide.',
            provider: { '@type': 'VocationalSchool', name: 'Associated Training Services', url: 'https://www.operator-school.com' },
            timeRequired: 'P3W',
            occupationalCredentialAwarded: 'Heavy Equipment Operator Certification',
            financialAidEligible: 'GI Bill Chapters 30, 31, 33, 35',
            offers: { '@type': 'Offer', category: 'Tuition', url: 'https://www.operator-school.com/#enroll' },
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          item: {
            '@type': 'Course',
            name: 'Crane Operator Training (NCCCO)',
            description: 'NCCCO certification prep. Mobile and tower cranes. Intensive hands-on operating time.',
            provider: { '@type': 'VocationalSchool', name: 'Associated Training Services', url: 'https://www.operator-school.com' },
            timeRequired: 'P4W',
            occupationalCredentialAwarded: 'NCCCO Crane Operator Certification',
            financialAidEligible: 'GI Bill Chapters 30, 31, 33, 35',
            offers: { '@type': 'Offer', category: 'Tuition', url: 'https://www.operator-school.com/#enroll' },
          },
        },
        {
          '@type': 'ListItem',
          position: 3,
          item: {
            '@type': 'Course',
            name: 'Class-A CDL Truck Driving',
            description: "Earn your commercial driver's license. Pairs perfectly with heavy equipment certification.",
            provider: { '@type': 'VocationalSchool', name: 'Associated Training Services', url: 'https://www.operator-school.com' },
            timeRequired: 'P4W',
            occupationalCredentialAwarded: 'Class-A Commercial Driver\'s License (CDL)',
            financialAidEligible: 'GI Bill Chapters 30, 31, 33, 35',
            offers: { '@type': 'Offer', category: 'Tuition', url: 'https://www.operator-school.com/#enroll' },
          },
        },
      ],
    },
  ],
};

const BASE = import.meta.env.BASE_URL;

/* ─── Design tokens ──────────────────────────────────────────── */
const T = {
  bg:      '#FAFAFA',
  surface: '#FFFFFF',
  border:  'rgba(26,26,26,0.12)',
  rule:    'rgba(26,26,26,0.08)',
  text:    '#1A1A1A',
  muted:   'rgba(26,26,26,0.52)',
  dim:     'rgba(26,26,26,0.32)',
  dark:    '#1C1917',
  accent:  '#FFC72C',   // yellow — primary CTA on dark backgrounds
  display: "'Noto Sans', sans-serif",
  font:    "'Noto Sans', sans-serif",
};

/* ─── Scroll-reveal hook ─────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ─── Static data ─────────────────────────────────────────────── */
const PROGRAMS = [
  'Heavy Equipment', 'Mobile Crane', 'Truck Driving',
  'Rigging/Signalperson', 'Tower Crane', 'Digger Derrick',
  'Specialized Training', 'Training Dates', 'Get Your CDL Permit',
];

const SOCIALS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/ATSheavyequipmentschool/#',
    icon: <svg aria-hidden="true" focusable="false" className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>,
  },
  {
    label: 'X',
    href: 'https://x.com/equipmentschool',
    icon: <svg aria-hidden="true" focusable="false" className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UCHvcNTo0Qvzde1qRhOV1VTw',
    icon: <svg aria-hidden="true" focusable="false" className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/associated-training-services-10236814',
    icon: <svg aria-hidden="true" focusable="false" className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
];

const PROGRAM_CARDS = [
  {
    img: `${BASE}equip.jpg`, label: 'Program 01',
    title: 'HEAVY EQUIPMENT\nOPERATOR',
    desc: 'Bulldozers, excavators, scrapers, dump trucks. Direct access to construction sites nationwide.',
    duration: '3–6 wks', salary: '$55K–$78K',
  },
  {
    img: `${BASE}crane.jpg`, label: 'Program 02',
    title: 'CRANE OPERATOR\nTRAINING',
    desc: 'NCCCO certification prep. Mobile and tower cranes. Intensive hands-on operating time.',
    duration: '4–8 wks', salary: '$62K–$85K',
  },
  {
    img: `${BASE}cdl.jpg`, label: 'Program 03',
    title: 'CLASS-A CDL\nTRUCK DRIVING',
    desc: "Earn your commercial driver's license. Pairs perfectly with heavy equipment certification.",
    duration: '4 wks', salary: '$50K–$70K',
  },
];

const TESTIMONIALS = [
  {
    name: 'Greg Martineau',
    role: 'Crane Operator — 50-Ton Grove RT',
    text: 'I just want to say thank you for the training and certification I received at ATS. I am now working for Tanco running a 50-ton Grove RT. The best thing I ever did was attend your school.',
  },
  {
    name: 'Reuben S.',
    role: 'Crane Operator — Midland, TX',
    text: 'I would like to thank Associated Training Services for their help in furthering my career. I am now working in Midland, Texas as a Crane Operator. Couldn\'t be happier with my decision.',
  },
  {
    name: 'Tyler Morrow',
    role: 'Heavy Equipment & Crane Graduate',
    text: 'Been here for the last 3 months for heavy and crane and it\'s always nice to see the staff and catch up. Great people, great instructors, great training.',
  },
  {
    name: 'Steve Gonzalez',
    role: 'Heavy Equipment Graduate',
    text: 'All the instructors are helpful and knowledgeable with both the course study and industry information. I would highly recommend ATS to anyone looking to get into this field.',
  },
  {
    name: 'Tad H.',
    role: 'Crane Program Graduate',
    text: 'Chris is a phenomenal teacher. He takes pride in his work and is very informative. I learned far more than I expected going into the program.',
  },
  {
    name: 'John B.',
    role: 'ATS — Crane Program',
    text: 'I couldn\'t be happier with my decision to attend ATS. The instructors are top-notch and the hands-on operating time is invaluable. Returning for a second program.',
  },
];

/* ─── App ─────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage]             = useState('home');
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formData, setFormData]     = useState({ name: '', email: '', phone: '', program: '' });

  useReveal();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted!\nName: ${formData.name}\nProgram: ${formData.program}`);
  };

  const nav = (p) => setPage(p);

  useSEO({
    title: 'Associated Training Services — Heavy Equipment, Crane & CDL Training',
    description: 'Hands-on heavy equipment, crane operator, and CDL training since 1959. GI Bill® approved. Lifetime job placement support. Sun Prairie, WI. Call (800) 383-7364.',
    schema: HOME_SCHEMA,
  });

  if (page === 'hiring')        return <Hiring        onBack={() => setPage('home')} onNavigate={nav} />;
  if (page === 'onboard')       return <Onboard       onBack={() => setPage('home')} onNavigate={nav} />;
  if (page === 'about')         return <About         onBack={() => setPage('home')} onNavigate={nav} />;
  if (page === 'privacy')       return <Privacy       onBack={() => setPage('home')} onNavigate={nav} />;
  if (page === 'terms')         return <Terms         onBack={() => setPage('home')} onNavigate={nav} />;
  if (page === 'accessibility') return <Accessibility onBack={() => setPage('home')} onNavigate={nav} />;

  return (
    <div style={{ background: T.bg, color: T.text, fontFamily: T.font }}>

      <style>{`
        body { background: ${T.bg} !important; }

        /* ── Tablet (601–900px) ── */
        @media (max-width: 900px) and (min-width: 601px) {
          .ats-hero-pad  { padding: 80px 28px 88px !important; }
          .ats-section   { padding: 72px 28px !important; }
          .ats-form-card { padding: 32px 28px !important; }
        }

        /* ── Layout grids ── */
        .ats-nav-links { display: flex; }
        .ats-ham       { display: none !important; }
        .ats-prog-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
        .ats-foot-grid { display: grid; grid-template-columns: 4fr 3fr 2fr 3fr; gap: 40px; }
        @media (max-width: 900px) {
          .ats-nav-links { display: none !important; }
          .ats-ham       { display: flex !important; }
          .ats-prog-grid { grid-template-columns: 1fr !important; }
          .ats-foot-grid { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }
        }
        @media (max-width: 600px) {
          .ats-nav-inner { padding: 0 20px !important; }
          .ats-hero-pad  { padding: 60px 20px 72px !important; }
          .ats-section   { padding: 60px 20px !important; }
          .ats-foot-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .ats-stats     { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 20px !important; margin-top: 36px !important; }
          .hero-btns     { flex-direction: column !important; gap: 10px !important; }
          .btn-yellow    { width: 100% !important; justify-content: center !important; }
          .btn-ghost     { width: 100% !important; justify-content: center !important; }
          .ats-form-card { padding: 28px 20px !important; }
        }

        /* ── Scroll reveal ── */
        [data-reveal] {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
        }
        [data-reveal].revealed { opacity: 1; transform: none; }
        [data-delay="1"] { transition-delay: 0.10s; }
        [data-delay="2"] { transition-delay: 0.18s; }
        [data-delay="3"] { transition-delay: 0.26s; }
        [data-delay="4"] { transition-delay: 0.34s; }

        /* ── Hero entrance ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: none; }
        }
        .hero-line-1 { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .15s both; }
        .hero-line-2 { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .28s both; }
        .hero-line-3 { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .40s both; }
        .hero-body   { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .52s both; }
        .hero-btns   { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .62s both; }
        .hero-stats  { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) .72s both; }

        /* ── Nav links — underline slide ── */
        .ats-nav-link {
          position: relative;
          color: ${T.muted};
          transition: color .2s;
        }
        .ats-nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 1.5px;
          background: ${T.text};
          transition: width .25s cubic-bezier(.22,1,.36,1);
        }
        .ats-nav-link:hover { color: ${T.text} !important; }
        .ats-nav-link:hover::after { width: 100%; }

        /* ── Dropdown items ── */
        .ats-drop-item { transition: color .15s, background .15s; }
        .ats-drop-item:hover { color: ${T.dark} !important; background: rgba(0,0,0,0.04) !important; }

        /* ── Yellow CTA (dark sections) ── */
        .btn-yellow {
          display: inline-flex; align-items: center;
          font-family: ${T.display}; font-weight: 800; font-size: 13px;
          letter-spacing: .14em; text-transform: uppercase;
          padding: 15px 36px;
          background: ${T.accent}; color: ${T.dark};
          border: none; cursor: pointer;
          transition: transform .2s cubic-bezier(.22,1,.36,1), box-shadow .2s;
        }
        .btn-yellow:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 8px 28px rgba(255,199,44,.45);
        }
        .btn-yellow:active { transform: scale(.98); }

        /* ── Dark CTA (light sections) ── */
        .btn-dark {
          display: inline-flex; align-items: center; justify-content: center;
          font-family: ${T.display}; font-weight: 800; font-size: 13px;
          letter-spacing: .14em; text-transform: uppercase;
          padding: 15px 36px;
          background: ${T.dark}; color: #fff;
          border: none; cursor: pointer; width: 100%;
          transition: transform .2s cubic-bezier(.22,1,.36,1), box-shadow .2s, background .2s;
        }
        .btn-dark:hover {
          transform: translateY(-2px) scale(1.01);
          box-shadow: 0 8px 24px rgba(28,25,23,.28);
          background: #2e2b27;
        }
        .btn-dark:active { transform: scale(.98); }

        /* ── Ghost button (dark bg) ── */
        .btn-ghost {
          display: inline-flex; align-items: center;
          font-family: ${T.display}; font-weight: 800; font-size: 13px;
          letter-spacing: .14em; text-transform: uppercase;
          padding: 14px 34px;
          background: transparent; color: #fff;
          border: 1.5px solid rgba(255,255,255,.28);
          text-decoration: none; cursor: pointer;
          transition: border-color .2s, background .2s, color .2s, transform .2s cubic-bezier(.22,1,.36,1);
          position: relative; overflow: hidden;
        }
        .btn-ghost::before {
          content: '';
          position: absolute; inset: 0;
          background: rgba(255,255,255,.10);
          transform: scaleX(0); transform-origin: left;
          transition: transform .3s cubic-bezier(.22,1,.36,1);
        }
        .btn-ghost:hover { border-color: rgba(255,255,255,.70); transform: translateY(-2px); }
        .btn-ghost:hover::before { transform: scaleX(1); }

        /* ── Program cards ── */
        .ats-card {
          background: ${T.surface};
          border: 1px solid ${T.border};
          overflow: hidden;
          display: flex; flex-direction: column;
          transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s;
          cursor: pointer;
        }
        .ats-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 48px rgba(28,25,23,.13);
        }
        .ats-card-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform .5s cubic-bezier(.22,1,.36,1);
        }
        .ats-card:hover .ats-card-img { transform: scale(1.05); }

        /* ── Social icons ── */
        .ats-social {
          transition: border-color .2s, color .2s, transform .2s cubic-bezier(.22,1,.36,1) !important;
        }
        .ats-social:hover {
          border-color: ${T.accent} !important;
          color: ${T.accent} !important;
          transform: translateY(-2px) scale(1.1);
        }

        /* ── Footer links ── */
        .ats-foot-link { transition: color .15s !important; }
        .ats-foot-link:hover { color: ${T.accent} !important; }

        /* ── Form fields ── */
        .ats-field {
          width: 100%; background: ${T.surface};
          border: none; border-bottom: 1.5px solid ${T.border};
          border-radius: 0; color: ${T.text};
          font-family: ${T.font}; font-size: 15px;
          padding: 10px 0; outline: none;
          transition: border-color .2s;
        }
        .ats-field:focus { border-bottom-color: ${T.dark}; }
        .ats-field::placeholder { color: ${T.dim}; }
        .ats-field-wrap { position: relative; margin-bottom: 28px; }
        .ats-label {
          display: block; font-family: ${T.font}; font-size: 10px;
          letter-spacing: .18em; text-transform: uppercase;
          color: ${T.dim}; margin-bottom: 6px;
          transition: color .2s;
        }
        .ats-field-wrap:focus-within .ats-label { color: ${T.dark}; }

        /* ── Veterans items ── */
        .vet-item {
          border-left: 3px solid ${T.accent}; padding-left: 16px;
          transition: transform .2s cubic-bezier(.22,1,.36,1);
        }
        .vet-item:hover { transform: translateX(4px); }

        /* ── Testimonial marquee ── */
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .ats-marquee-track {
          display: flex;
          width: max-content;
        }
        .ats-marquee-track.going-left  { animation: marquee-left  42s linear infinite; }
        .ats-marquee-track.going-right { animation: marquee-right 36s linear infinite; }
        .ats-review-card {
          flex-shrink: 0; width: 340px; margin: 0 10px;
          padding: 28px 28px 24px;
          background: rgba(255,255,255,0.035);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 2px;
        }
        @media (prefers-reduced-motion: reduce) {
          .ats-marquee-track { animation: none !important; }
        }
      `}</style>

      {/* ── Sticky Nav ─────────────────────────────────────────── */}
      <nav aria-label="Main navigation" style={{ position: 'sticky', top: 0, zIndex: 50, background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div className="ats-nav-inner" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          <a href="#" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, textDecoration: 'none' }}>
            <img src={`${BASE}logo.png`} alt="ATS" style={{ height: 42, width: 42, objectFit: 'contain', transition: 'transform .2s cubic-bezier(.22,1,.36,1)' }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
            />
            <span style={{ display: 'none', alignItems: 'center', background: T.dark, color: '#fff', fontFamily: T.display, fontWeight: 800, fontSize: 18, padding: '4px 10px' }}>ATS</span>
          </a>

          {/* Desktop links */}
          <div className="ats-nav-links" style={{ alignItems: 'center', gap: 32 }}>
            <div style={{ position: 'relative' }}
              onMouseEnter={() => setProgramsOpen(true)}
              onMouseLeave={() => setProgramsOpen(false)}
            >
              <button type="button" className="ats-nav-link"
                aria-expanded={programsOpen}
                aria-haspopup="true"
                aria-controls="programs-menu"
                style={{ fontFamily: T.font, fontSize: 14, fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, padding: '20px 0' }}
              >
                Programs
                <svg aria-hidden="true" focusable="false" width="11" height="11" viewBox="0 0 20 20" fill="currentColor" style={{ opacity: 0.5, transition: 'transform .2s', transform: programsOpen ? 'rotate(180deg)' : 'none' }}>
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </button>
              {programsOpen && (
                <div id="programs-menu" role="menu" style={{ position: 'absolute', top: '100%', left: 0, background: T.surface, border: `1px solid ${T.border}`, boxShadow: '0 12px 40px rgba(0,0,0,0.10)', minWidth: 224, padding: '6px 0', zIndex: 100 }}>
                  {PROGRAMS.map((item) => (
                    <a key={item} href="#programs" role="menuitem" className="ats-drop-item"
                      style={{ display: 'block', padding: '10px 20px', fontFamily: T.font, fontSize: 13, color: T.muted, textDecoration: 'none' }}
                    >{item}</a>
                  ))}
                </div>
              )}
            </div>
            <a href="#veterans" className="ats-nav-link" style={{ fontFamily: T.font, fontSize: 14, fontWeight: 500, textDecoration: 'none', padding: '20px 0' }}>For Veterans</a>
            <a href="#enroll"   className="ats-nav-link" style={{ fontFamily: T.font, fontSize: 14, fontWeight: 500, textDecoration: 'none', padding: '20px 0' }}>Financial Aid</a>
            <button type="button" onClick={() => setPage('hiring')} className="ats-nav-link" style={{ fontFamily: T.font, fontSize: 14, fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', padding: '20px 0' }}>Hire Instructors</button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <a href="tel:8003837364" style={{ fontFamily: T.font, fontWeight: 700, fontSize: 14, color: T.text, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, transition: 'opacity .2s' }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '.7'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            >
              <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-2.85-8.7A2 2 0 012.18 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.46-.46a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
              </svg>
              (800) 383-7364
            </a>
            <button type="button" className="ats-ham"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
            >
              <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2" strokeLinecap="round">
                {mobileOpen
                  ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                  : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
                }
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-nav" aria-label="Mobile navigation" style={{ borderTop: `1px solid ${T.rule}`, background: T.surface, padding: '20px 32px 24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <a href="#programs" onClick={() => setMobileOpen(false)} style={{ fontFamily: T.font, fontSize: 16, fontWeight: 500, color: T.text, textDecoration: 'none' }}>Programs</a>
              <a href="#veterans" onClick={() => setMobileOpen(false)} style={{ fontFamily: T.font, fontSize: 16, fontWeight: 500, color: T.text, textDecoration: 'none' }}>For Veterans</a>
              <a href="#enroll"   onClick={() => setMobileOpen(false)} style={{ fontFamily: T.font, fontSize: 16, fontWeight: 500, color: T.text, textDecoration: 'none' }}>Financial Aid</a>
              <button onClick={() => { setMobileOpen(false); setPage('hiring'); }} style={{ fontFamily: T.font, fontSize: 16, fontWeight: 500, color: T.text, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}>Hire Instructors</button>
              <button onClick={() => { setMobileOpen(false); setPage('onboard'); }} className="btn-dark" style={{ marginTop: 4 }}>
                Start Enrollment
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ── Main content ───────────────────────────────────────── */}
      <main id="main-content">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section style={{ background: T.dark, minHeight: '92vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: `url("${BASE}hero.jpg")`, backgroundSize: 'cover', backgroundPosition: 'center right' }} />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #1C1917 36%, rgba(28,25,23,.82) 60%, rgba(28,25,23,.10) 100%)' }} />

        <div className="ats-hero-pad" style={{ position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto', width: '100%', padding: '100px 32px' }}>
          <p className="hero-line-1" style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', fontWeight: 700, marginBottom: 20 }}>
            Now Enrolling · GI Bill® Approved
          </p>
          <h1 style={{ margin: '0 0 28px', maxWidth: 680 }}>
            <span className="hero-line-2" style={{ display: 'block', fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(2rem, 5.5vw, 5rem)', color: '#fff', lineHeight: 0.9, letterSpacing: '-0.01em' }}>GET CERTIFIED.</span>
            <span className="hero-line-3" style={{ display: 'block', fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(2rem, 5.5vw, 5rem)', color: '#fff', lineHeight: 0.9, letterSpacing: '-0.01em' }}>GET HIRED.</span>
            <span className="hero-line-3" style={{ display: 'block', fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(2rem, 5.5vw, 5rem)', color: T.accent, lineHeight: 0.9, letterSpacing: '-0.01em' }}>START IN WEEKS.</span>
          </h1>
          <p className="hero-body" style={{ fontFamily: T.font, fontSize: 17, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, margin: '0 0 40px', maxWidth: 480 }}>
            Hands-on heavy equipment, crane operator, and CDL training.
            Lifetime job placement support — included with every program.
          </p>
          <div className="hero-btns" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button onClick={() => setPage('onboard')} className="btn-yellow">Start Enrollment</button>
            <a href="#programs" className="btn-ghost">View Programs</a>
          </div>

          <div className="hero-stats ats-stats" style={{ display: 'flex', gap: 40, marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.10)', flexWrap: 'wrap' }}>
            {[
              { v: '1959',   l: 'Founded' },
              { v: '65+',    l: 'Years Training' },
              { v: '2,000+', l: 'Veterans Trained' },
              { v: '100%',   l: 'GI Bill Approved' },
              { v: '4 wks',  l: 'Avg. to Certified' },
            ].map((s, i) => (
              <div key={s.l} style={{ animation: `fadeUp .6s cubic-bezier(.22,1,.36,1) ${.75 + i * .08}s both` }}>
                <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 30, color: '#fff', lineHeight: 1, margin: '0 0 5px', letterSpacing: '-0.02em' }}>{s.v}</p>
                <p style={{ fontFamily: T.font, fontSize: 10, color: 'rgba(255,255,255,0.38)', textTransform: 'uppercase', letterSpacing: '0.14em', margin: 0 }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Programs ──────────────────────────────────────────── */}
      <section id="programs" className="ats-section" style={{ background: T.bg, padding: '88px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div data-reveal style={{ marginBottom: 48 }}>
            <p style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.muted, fontWeight: 700, marginBottom: 12 }}>Training Programs</p>
            <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', color: T.text, lineHeight: 0.95, letterSpacing: '-0.01em', margin: 0 }}>
              CHOOSE YOUR<br/>CAREER PATH
            </h2>
          </div>

          <div className="ats-prog-grid">
            {PROGRAM_CARDS.map((card, i) => (
              <div key={card.label} className="ats-card" data-reveal data-delay={String(i + 1)}>
                <div style={{ height: 220, overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
                  <img src={card.img} alt={card.title} className="ats-card-img" />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(28,25,23,0.60) 0%, transparent 55%)' }} />
                  <p style={{ position: 'absolute', bottom: 14, left: 16, fontFamily: T.font, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.70)', margin: 0 }}>{card.label}</p>
                </div>
                <div style={{ padding: '24px 24px 28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 26, color: T.text, lineHeight: 1.05, letterSpacing: '-0.01em', margin: '0 0 12px', whiteSpace: 'pre-line' }}>{card.title}</h3>
                  <p style={{ fontFamily: T.font, fontSize: 14, color: T.muted, lineHeight: 1.7, margin: '0 0 20px', flex: 1 }}>{card.desc}</p>
                  <div style={{ display: 'flex', borderTop: `1px solid ${T.rule}`, borderBottom: `1px solid ${T.rule}`, padding: '14px 0', marginBottom: 20 }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 22, color: T.text, lineHeight: 1, margin: '0 0 3px' }}>{card.duration}</p>
                      <p style={{ fontFamily: T.font, fontSize: 9, color: T.dim, textTransform: 'uppercase', letterSpacing: '0.16em', margin: 0 }}>Duration</p>
                    </div>
                    <div style={{ width: 1, background: T.rule, margin: '0 20px', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 22, color: T.text, lineHeight: 1, margin: '0 0 3px' }}>{card.salary}</p>
                      <p style={{ fontFamily: T.font, fontSize: 9, color: T.dim, textTransform: 'uppercase', letterSpacing: '0.16em', margin: 0 }}>Est. Salary</p>
                    </div>
                  </div>
                  <button onClick={() => setPage('onboard')} className="btn-dark" style={{ padding: '13px' }}>Get Details →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <section style={{ background: T.dark, padding: '88px 0', overflow: 'hidden' }} aria-label="Graduate testimonials">

        {/* Header */}
        <div data-reveal style={{ maxWidth: 1200, margin: '0 auto 52px', padding: '0 32px', textAlign: 'center' }}>
          <p style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.accent, fontWeight: 700, marginBottom: 14 }}>
            Graduate Reviews
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 5, marginBottom: 18 }} aria-label="5 out of 5 stars">
            {[0,1,2,3,4].map(i => (
              <svg key={i} aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill={T.accent}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>
          <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', color: '#fff', lineHeight: 0.95, letterSpacing: '-0.01em', margin: '0 0 14px' }}>
            WHAT OUR<br />GRADUATES SAY
          </h2>
          <p style={{ fontFamily: T.font, fontSize: 15, color: 'rgba(255,255,255,0.40)', margin: 0 }}>
            Real reviews from ATS graduates working in the field.
          </p>
        </div>

        {/* Row 1 — scrolls left */}
        <div style={{ overflow: 'hidden', marginBottom: 16 }} aria-hidden="true">
          <div className="ats-marquee-track going-left">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <div key={i} className="ats-review-card">
                <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
                  {[0,1,2,3,4].map(j => (
                    <svg key={j} aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill={T.accent}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <p style={{ fontFamily: T.font, fontSize: 14, color: 'rgba(255,255,255,0.72)', lineHeight: 1.75, margin: '0 0 20px', fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <p style={{ fontFamily: T.font, fontWeight: 700, fontSize: 13, color: '#fff', margin: '0 0 3px' }}>{t.name}</p>
                <p style={{ fontFamily: T.font, fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0 }}>{t.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right, offset start */}
        <div style={{ overflow: 'hidden' }} aria-hidden="true">
          <div className="ats-marquee-track going-right">
            {[...TESTIMONIALS.slice(3), ...TESTIMONIALS.slice(0,3), ...TESTIMONIALS.slice(3), ...TESTIMONIALS.slice(0,3)].map((t, i) => (
              <div key={i} className="ats-review-card">
                <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
                  {[0,1,2,3,4].map(j => (
                    <svg key={j} aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill={T.accent}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <p style={{ fontFamily: T.font, fontSize: 14, color: 'rgba(255,255,255,0.72)', lineHeight: 1.75, margin: '0 0 20px', fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <p style={{ fontFamily: T.font, fontWeight: 700, fontSize: 13, color: '#fff', margin: '0 0 3px' }}>{t.name}</p>
                <p style={{ fontFamily: T.font, fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0 }}>{t.role}</p>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ── Veterans ──────────────────────────────────────────── */}
      <section id="veterans" className="ats-section" style={{
        backgroundImage: `linear-gradient(to right, rgba(28,25,23,0.93) 0%, rgba(28,25,23,0.72) 60%, rgba(28,25,23,0.40) 100%), url("${BASE}veterans.jpg")`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        padding: '88px 32px',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p data-reveal style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.accent, fontWeight: 700, marginBottom: 16 }}>
            Military Veterans &amp; Reservists
          </p>
          <h2 data-reveal style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.8rem, 4.5vw, 3.6rem)', color: '#fff', lineHeight: 0.92, letterSpacing: '-0.01em', margin: '0 0 28px' }}>
            FROM SERVICE<br/>TO THE JOB SITE.
          </h2>
          <p data-reveal style={{ fontFamily: T.font, fontSize: 17, color: 'rgba(255,255,255,0.58)', lineHeight: 1.75, margin: '0 0 44px', maxWidth: 520 }}>
            GI Bill® approved. Free on-campus housing. Lifetime job placement.
            We handle your benefits paperwork — you focus on training.
          </p>
          <div data-reveal style={{ display: 'flex', gap: 40, marginBottom: 48, flexWrap: 'wrap' }}>
            {[
              { label: 'GI Bill Approved', sub: 'Ch. 30, 31, 33, 35' },
              { label: 'Free Housing',     sub: 'On-campus lodging' },
              { label: 'Job Placement',    sub: 'Lifetime support' },
            ].map((item, i) => (
              <div key={item.label} className="vet-item" data-reveal data-delay={String(i + 1)}>
                <p style={{ fontFamily: T.font, fontWeight: 700, fontSize: 15, color: '#fff', margin: '0 0 4px' }}>{item.label}</p>
                <p style={{ fontFamily: T.font, fontSize: 13, color: 'rgba(255,255,255,0.44)', margin: 0 }}>{item.sub}</p>
              </div>
            ))}
          </div>
          <div data-reveal>
            <button onClick={() => setPage('onboard')} className="btn-yellow">Check GI Bill Status →</button>
          </div>
        </div>
      </section>

      {/* ── Lead Form ─────────────────────────────────────────── */}
      <section id="enroll" className="ats-section" style={{ background: T.bg, padding: '88px 32px' }}>
        <div style={{ maxWidth: 540, margin: '0 auto' }}>
          <p data-reveal style={{ fontFamily: T.font, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.muted, fontWeight: 700, marginBottom: 12, textAlign: 'center' }}>Get Started</p>
          <h2 data-reveal style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', color: T.text, lineHeight: 0.95, letterSpacing: '-0.01em', margin: '0 0 12px', textAlign: 'center' }}>
            REQUEST INFO
          </h2>
          <p data-reveal style={{ fontFamily: T.font, fontSize: 15, color: T.muted, textAlign: 'center', margin: '0 0 40px', lineHeight: 1.65 }}>
            Pricing, schedule, and financial aid details — sent immediately.
          </p>

          <form data-reveal onSubmit={handleSubmit} className="ats-form-card" style={{ background: T.surface, border: `1px solid ${T.border}`, padding: '36px 40px' }}>
            {[
              { label: 'Full Name',    name: 'name',  type: 'text',  placeholder: 'John Doe' },
              { label: 'Email',        name: 'email', type: 'email', placeholder: 'john@example.com' },
              { label: 'Phone Number', name: 'phone', type: 'tel',   placeholder: '(555) 555-5555' },
            ].map((f) => (
              <div key={f.name} className="ats-field-wrap">
                <label htmlFor={`form-${f.name}`} className="ats-label">{f.label}</label>
                <input id={`form-${f.name}`} type={f.type} name={f.name} required
                  value={formData[f.name]} onChange={handleChange}
                  placeholder={f.placeholder}
                  className="ats-field"
                />
              </div>
            ))}
            <div className="ats-field-wrap">
              <label htmlFor="form-program" className="ats-label">Program of Interest</label>
              <select id="form-program" name="program" required value={formData.program} onChange={handleChange} className="ats-field"
                style={{ appearance: 'none', WebkitAppearance: 'none', cursor: 'pointer', color: formData.program ? T.text : T.dim }}
              >
                <option value="">Select a Program</option>
                <option value="Heavy Equipment">Heavy Equipment Operator</option>
                <option value="Crane Operator">Crane Operator (NCCCO)</option>
                <option value="Truck Driver">Class A CDL Driving</option>
              </select>
            </div>
            <button type="submit" className="btn-dark" style={{ marginTop: 8, padding: '16px' }}>
              Get Information &amp; Rates →
            </button>
          </form>
        </div>
      </section>

      </main>{/* end #main-content */}

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer style={{ background: T.dark }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 32px 0' }}>
          <div className="ats-foot-grid" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 56 }}>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <img src={`${BASE}logo.png`} alt="ATS" style={{ height: 80, width: 80, objectFit: 'contain' }}
                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
              />
              <span style={{ display: 'none', color: '#fff', fontFamily: T.display, fontWeight: 800, fontSize: 21 }}>ATS</span>
              <p style={{ fontFamily: T.font, fontSize: 14, color: 'rgba(255,255,255,0.35)', lineHeight: 1.75, maxWidth: 280, margin: 0 }}>
                Hands-on heavy equipment and crane operator training since 1959. GI Bill® approved. Family owned and operated.
              </p>
              <div style={{ display: 'flex', gap: 10 }}>
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    className="ats-social"
                    style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}
                  >{s.icon}</a>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ fontFamily: T.font, fontSize: 10, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Training Programs</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                {PROGRAMS.map((p) => (
                  <li key={p}><a href="#programs" className="ats-foot-link" style={{ fontFamily: T.font, fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>{p}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontFamily: T.font, fontSize: 10, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Company</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                {[
                  { label: 'About Us',       onClick: () => setPage('about') },
                  { label: 'For Veterans',   href: '#veterans' },
                  { label: 'Financial Aid',  href: '#enroll' },
                  { label: 'Training Dates', href: '#programs' },
                  { label: 'Careers',        onClick: () => setPage('hiring') },
                  { label: 'Enroll Now',     onClick: () => setPage('onboard') },
                ].map((l) => (
                  <li key={l.label}>
                    {l.onClick
                      ? <button onClick={l.onClick} className="ats-foot-link" style={{ fontFamily: T.font, fontSize: 13, color: 'rgba(255,255,255,0.35)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>{l.label}</button>
                      : <a href={l.href} className="ats-foot-link" style={{ fontFamily: T.font, fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>{l.label}</a>
                    }
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontFamily: T.font, fontSize: 10, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Contact Us</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <p style={{ fontFamily: T.font, fontSize: 10, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: 6 }}>Address</p>
                  <p style={{ fontFamily: T.font, fontSize: 13, color: 'rgba(255,255,255,0.50)', lineHeight: 1.7, margin: 0 }}>7132 Elder Lane<br/>Sun Prairie, WI 53590</p>
                </div>
                <div>
                  <p style={{ fontFamily: T.font, fontSize: 10, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: 6 }}>Phone</p>
                  <a href="tel:8003837364" className="ats-foot-link" style={{ fontFamily: T.font, fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.70)', textDecoration: 'none' }}>(800) 383-7364</a>
                </div>
                <div>
                  <p style={{ fontFamily: T.font, fontSize: 10, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: 6 }}>Email</p>
                  <a href="mailto:admissions@operator-school.com" className="ats-foot-link" style={{ fontFamily: T.font, fontSize: 13, color: 'rgba(255,255,255,0.50)', textDecoration: 'none', wordBreak: 'break-all' }}>admissions@operator-school.com</a>
                </div>
                <a href="#veterans" style={{ fontFamily: T.font, fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: T.accent, textDecoration: 'none', transition: 'opacity .2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '.7'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >Check GI Bill Status →</a>
              </div>
            </div>

          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ fontFamily: T.font, fontSize: 11, color: 'rgba(255,255,255,0.20)', margin: 0 }}>&copy; 2026 Associated Training Services. All rights reserved.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <p style={{ fontFamily: T.font, fontSize: 11, color: 'rgba(255,255,255,0.15)', margin: 0 }}>GI Bill&reg; is a registered trademark of the U.S. Department of Veterans Affairs.</p>
              <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.12)' }} />
              {[
                { label: 'Privacy Policy',  page: 'privacy' },
                { label: 'Terms of Service', page: 'terms' },
                { label: 'Accessibility',    page: 'accessibility' },
              ].map((l) => (
                <button key={l.page} onClick={() => setPage(l.page)}
                  style={{ fontFamily: T.font, fontSize: 11, color: 'rgba(255,255,255,0.30)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, transition: 'color .15s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.70)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.30)'}
                >{l.label}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
