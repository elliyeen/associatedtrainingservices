import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSEO } from './useSEO';

/* ─── Fonts ──────────────────────────────────────────────────────────────────
   Noto Sans 300/400/700/800 → all type
   Injected once via <style> in the root component.
*/

// ─── Abandon detection ────────────────────────────────────────────────────────
function useAbandonDetection({ contact, step, program, userType }) {
  const fired = useRef(false);

  const fire = useCallback(() => {
    if (fired.current) return;
    if (!contact?.email || step >= 5) return;
    fired.current = true;

    const payload = JSON.stringify({
      name:      contact.name  || '',
      email:     contact.email,
      phone:     contact.phone || null,
      program:   program       || 'unknown',
      step,
      userType,
      timestamp: new Date().toISOString(),
    });

    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/v1/abandon', payload);
    } else {
      fetch('/api/v1/abandon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  }, [contact, step, program, userType]);

  useEffect(() => {
    const onUnload     = () => fire();
    const onVisibility = () => { if (document.visibilityState === 'hidden') fire(); };
    window.addEventListener('beforeunload', onUnload);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('beforeunload', onUnload);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [fire]);
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const BASE = import.meta.env.BASE_URL;

const PROGRAM_DATA = {
  'heavy-equipment': {
    label: 'Heavy Equipment Operator', tag: 'Program 01', image: `${BASE}equip.jpg`,
    duration: '3–6 wks', salary: '$55K–$78K', startDate: 'Aug 11, 2025',
    desc: 'Bulldozers, excavators, scrapers, dump trucks. Direct access to construction sites nationwide.',
  },
  crane: {
    label: 'Crane Operator', tag: 'Program 02', image: `${BASE}crane.jpg`,
    duration: '4–8 wks', salary: '$62K–$85K', startDate: 'Aug 25, 2025',
    desc: 'NCCCO certification prep. Mobile and tower cranes. Hands-on operating time every day.',
  },
  cdl: {
    label: 'Class-A CDL Truck Driving', tag: 'Program 03', image: `${BASE}cdl.jpg`,
    duration: '4 wks', salary: '$50K–$70K', startDate: 'Aug 11, 2025',
    desc: "Earn your commercial driver's license. Pairs perfectly with heavy equipment certification.",
  },
  unsure: {
    label: 'Heavy Equipment Operator', tag: 'Most Popular', image: `${BASE}equip.jpg`,
    duration: '3–6 wks', salary: '$55K–$78K', startDate: 'Aug 11, 2025',
    desc: 'Our most popular program for career changers. Instructors will help you find your perfect fit.',
  },
};

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useTypewriter(text, speed = 22, active = true) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!active) return;
    setDisplayed(''); setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(id); setDone(true); }
    }, speed);
    return () => clearInterval(id);
  }, [text, active]);
  return { displayed, done };
}

// ─── Design tokens ────────────────────────────────────────────────────────────
const T = {
  bg:      '#131210',
  surface: '#1a1814',
  rule:    'rgba(255,255,255,0.08)',
  muted:   'rgba(255,255,255,0.35)',
  dim:     'rgba(255,255,255,0.18)',
  text:    'rgba(255,255,255,0.88)',
  accent:  '#FFC72C',
  ok:      '#6ee7b7',   // muted emerald — not shouting
  warn:    '#fbbf24',
  font:    "'Noto Sans', sans-serif",
  display: "'Noto Sans', sans-serif",
};

// ─── Step progress bar ────────────────────────────────────────────────────────
function StepBar({ current, total = 5 }) {
  const pct = ((current - 1) / (total - 1)) * 100;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ flex: 1, height: 1, background: T.rule, position: 'relative', overflow: 'visible' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, height: '100%',
          width: `${pct}%`, background: T.accent,
          transition: 'width 0.5s cubic-bezier(.4,0,.2,1)',
        }} />
      </div>
      <span style={{ fontFamily: T.font, fontSize: 11, color: T.muted, letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
        Step {current} of {total}
      </span>
    </div>
  );
}

// ─── Assistant message ────────────────────────────────────────────────────────
// Tufte: no avatar icon — the label "ATS" carries the meaning precisely.
function AssistantMessage({ text, delay = 0 }) {
  const [phase, setPhase] = useState(0); // 0=hidden 1=ellipsis 2=text
  const { displayed } = useTypewriter(text, 20, phase === 2);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), delay);
    const t2 = setTimeout(() => setPhase(2), delay + 750);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [delay]);

  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 20,
      opacity: phase > 0 ? 1 : 0, transform: phase > 0 ? 'none' : 'translateY(6px)',
      transition: 'all 0.3s ease',
    }}>
      {/* Minimal label — no icon, just a thin rule and the abbreviation */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 2, flexShrink: 0 }}>
        <span style={{ fontFamily: T.display, fontSize: 10, fontWeight: 800, color: T.accent, letterSpacing: '0.12em' }}>ATS</span>
        <div style={{ width: 1, flex: 1, minHeight: 8, background: T.rule, marginTop: 4 }} />
      </div>
      <div style={{ paddingBottom: 4 }}>
        {phase === 1 ? (
          <span style={{ fontFamily: T.font, fontSize: 14, color: T.muted, letterSpacing: '0.1em' }}>...</span>
        ) : (
          <p style={{ fontFamily: T.font, fontSize: 15, color: T.text, lineHeight: 1.6, margin: 0 }}>
            {displayed || text}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Option card ─────────────────────────────────────────────────────────────
// Tufte: selection encoded by a yellow left border accent, not background fill.
function OptionCard({ label, sub, selected, onClick, delay = 0 }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), delay); return () => clearTimeout(t); }, [delay]);

  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      width: '100%', textAlign: 'left', padding: '13px 16px 13px 14px',
      background: 'none',
      borderTop: 'none', borderRight: 'none', borderBottom: `1px solid ${T.rule}`,
      borderLeft: `3px solid ${selected ? T.accent : 'transparent'}`,
      cursor: 'pointer',
      opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(-6px)',
      transition: 'opacity 0.25s ease, transform 0.25s ease, border-left-color 0.15s',
    }}>
      <div>
        <p style={{ fontFamily: T.font, fontWeight: 500, fontSize: 14, color: selected ? '#fff' : T.text, margin: 0 }}>{label}</p>
        {sub && <p style={{ fontFamily: T.font, fontSize: 12, color: T.muted, marginTop: 2, marginBottom: 0 }}>{sub}</p>}
      </div>
      {selected && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0, marginLeft: 12 }}>
          <path d="M2 6l3 3 5-5" stroke={T.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </button>
  );
}

// ─── Upload slot ──────────────────────────────────────────────────────────────
// Tufte: status as precise text label, not colored icons or badges.
function UploadSlot({ label, required, file, status, onFile }) {
  const ref  = useRef(null);
  const [drag, setDrag] = useState(false);

  const statusText = () => {
    if (status === 'scanning') return null; // shown as scan bar
    if (status === 'ok')   return <span style={{ fontFamily: T.font, fontSize: 11, color: T.ok,   letterSpacing: '0.08em' }}>Verified</span>;
    if (status === 'blur') return <span style={{ fontFamily: T.font, fontSize: 11, color: T.warn, letterSpacing: '0.08em' }}>Retake photo — image unclear</span>;
    return null;
  };

  return (
    <div
      onClick={() => !file && ref.current?.click()}
      onDragOver={e => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) onFile(f); }}
      style={{
        border: `1px dashed ${drag ? T.accent : file ? (status === 'ok' ? T.ok : status === 'blur' ? T.warn : T.dim) : T.dim}`,
        padding: '16px 18px', cursor: file ? 'default' : 'pointer',
        marginBottom: 10, transition: 'border-color 0.2s ease',
      }}
    >
      <input ref={ref} type="file" accept="image/*,.pdf" style={{ display: 'none' }}
        onChange={e => e.target.files[0] && onFile(e.target.files[0])} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontFamily: T.font, fontWeight: 500, fontSize: 13, color: T.text }}>
            {label}{required && <span style={{ color: T.accent, marginLeft: 3 }}>*</span>}
          </span>
          <p style={{ fontFamily: T.font, fontSize: 11, color: T.muted, margin: '3px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {file ? `${file.name}  ·  ${(file.size / 1024).toFixed(0)} KB` : 'Drag & drop or click  ·  JPG PNG PDF'}
          </p>
        </div>
        <div style={{ flexShrink: 0, textAlign: 'right' }}>
          {statusText()}
        </div>
      </div>

      {status === 'scanning' && (
        <div style={{ marginTop: 10, height: 1, background: T.rule, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, width: '30%', background: T.accent, animation: 'ats-scan 1s ease-in-out infinite' }} />
        </div>
      )}
    </div>
  );
}

// ─── Shared input ─────────────────────────────────────────────────────────────
// Tufte underline-only style — no box, no background.
function Field({ label, fieldKey, type, placeholder, required, value, onChange, inputRef }) {
  const [focused, setFocused] = useState(false);
  const inputId = fieldKey ? `onboard-${fieldKey}` : undefined;
  return (
    <div style={{ marginBottom: 24 }}>
      <label htmlFor={inputId} style={{ display: 'block', fontFamily: T.font, fontSize: 10, color: T.muted, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 6 }}>
        {label}{required && <span style={{ color: T.accent, marginLeft: 3 }}>*</span>}
      </label>
      <input
        id={inputId}
        ref={inputRef}
        type={type} required={required} placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', background: 'none', border: 'none',
          borderBottom: `1px solid ${focused ? T.accent : T.rule}`,
          color: '#fff', fontFamily: T.font, fontSize: 15, padding: '8px 0',
          outline: 'none', boxSizing: 'border-box',
          transition: 'border-color 0.2s ease',
        }}
      />
    </div>
  );
}

// ─── Primary button ───────────────────────────────────────────────────────────
function PrimaryBtn({ children, onClick, disabled, type = 'button', style: ext = {} }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{
      fontFamily: T.display, fontWeight: 800, fontSize: 14, letterSpacing: '0.12em',
      textTransform: 'uppercase', padding: '14px 32px', background: disabled ? T.rule : T.accent,
      color: disabled ? T.muted : '#131210', border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer', width: '100%',
      transition: 'background 0.2s ease',
      ...ext,
    }}>{children}</button>
  );
}

function GhostBtn({ children, onClick, style: ext = {} }) {
  return (
    <button type="button" onClick={onClick} style={{
      fontFamily: T.font, fontWeight: 500, fontSize: 12, color: T.muted,
      background: 'none', border: `1px solid ${T.rule}`, padding: '12px 24px',
      cursor: 'pointer', letterSpacing: '0.06em',
      transition: 'border-color 0.15s, color 0.15s',
      ...ext,
    }}>{children}</button>
  );
}

// ─── Step 1 ───────────────────────────────────────────────────────────────────
function Step1({ onNext }) {
  const [choice, setChoice]    = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [contact, setContact]  = useState({ name: '', email: '', phone: '' });
  const emailRef = useRef(null);

  const pickType = (key) => {
    setChoice(key);
    setTimeout(() => { setShowForm(true); setTimeout(() => emailRef.current?.focus(), 80); }, 280);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contact.name.trim() || !contact.email.trim()) return;
    onNext(choice, contact);
  };

  return (
    <div style={{ animation: 'ats-in 0.4s ease both' }}>
      {/* Header */}
      <div style={{ marginBottom: 48 }}>
        <p style={{ fontFamily: T.font, fontSize: 11, color: T.muted, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 16 }}>
          ATS Admissions Guide
        </p>
        <h1 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 'clamp(2.8rem, 8vw, 4.5rem)', color: '#fff', lineHeight: 0.95, letterSpacing: '-0.01em', margin: '0 0 20px' }}>
          LET'S GET<br />
          <span style={{ color: T.accent }}>YOU ENROLLED.</span>
        </h1>
        <p style={{ fontFamily: T.font, fontSize: 15, color: T.muted, maxWidth: 360, lineHeight: 1.65, margin: 0 }}>
          Answer a few questions and we'll map your path, check your benefits, and get your file ready.
        </p>
      </div>

      {/* Type selection — left-border accent only */}
      <div style={{ marginBottom: showForm ? 32 : 0 }}>
        <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 12 }}>Select your status</p>
        {[
          { key: 'civilian', label: 'Civilian',         sub: 'No prior military service' },
          { key: 'veteran',  label: 'Veteran / Active Duty', sub: 'Eligible for GI Bill benefits' },
        ].map((opt, i) => (
          <OptionCard key={opt.key} label={opt.label} sub={opt.sub}
            selected={choice === opt.key}
            onClick={() => !showForm && pickType(opt.key)}
            delay={120 + i * 80}
          />
        ))}
      </div>

      {/* Contact form */}
      {showForm && (
        <form onSubmit={handleSubmit} style={{ animation: 'ats-in 0.3s ease both', paddingTop: 8 }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 24 }}>
            So we can save your progress
          </p>
          <Field label="Full Name"        fieldKey="name"  type="text"  placeholder="John Smith"          required value={contact.name}  onChange={e => setContact(p => ({ ...p, name:  e.target.value }))} />
          <Field label="Email Address"    fieldKey="email" type="email" placeholder="john@example.com"    required value={contact.email} onChange={e => setContact(p => ({ ...p, email: e.target.value }))} inputRef={emailRef} />
          <Field label="Phone (optional)" fieldKey="phone" type="tel"   placeholder="(555) 555-5555"              value={contact.phone} onChange={e => setContact(p => ({ ...p, phone: e.target.value }))} />
          <div style={{ marginTop: 8 }}>
            <PrimaryBtn type="submit">Start My Enrollment &rarr;</PrimaryBtn>
          </div>
        </form>
      )}
    </div>
  );
}

// ─── Step 2 ───────────────────────────────────────────────────────────────────
function Step2({ onNext }) {
  const [savedProg, setSavedProg] = useState(null);
  const [prog, setProg]           = useState(null);
  const [time, setTime]           = useState(null);
  const [q2visible, setQ2visible] = useState(false);

  const handleProg = (p) => { setSavedProg(p); setProg(p); setTimeout(() => setQ2visible(true), 350); };
  const handleTime = (t) => { setTime(t); setTimeout(() => onNext({ program: savedProg || prog, timeline: t }), 400); };

  return (
    <div style={{ animation: 'ats-in 0.4s ease both' }}>
      <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 28 }}>Program Match</p>

      <AssistantMessage text="Which type of work interests you most?" delay={0} />
      <div style={{ marginLeft: 28, marginBottom: 28 }}>
        {[
          { key: 'heavy-equipment', label: 'Heavy Equipment',       sub: 'Excavators, bulldozers, scrapers' },
          { key: 'crane',           label: 'Crane Operation',        sub: 'Mobile & tower cranes, NCCCO cert' },
          { key: 'cdl',             label: 'Truck Driving — CDL',    sub: 'Class-A commercial license' },
          { key: 'unsure',          label: 'Not Sure Yet',           sub: 'Help me find the right fit' },
        ].map((opt, i) => (
          <OptionCard key={opt.key} label={opt.label} sub={opt.sub}
            selected={prog === opt.key}
            onClick={() => !prog && handleProg(opt.key)}
            delay={300 + i * 60} />
        ))}
      </div>

      {q2visible && (
        <div style={{ animation: 'ats-in 0.3s ease both' }}>
          <AssistantMessage text="What's your timeline for getting started?" delay={0} />
          <div style={{ marginLeft: 28 }}>
            {[
              { key: 'asap',      label: 'As soon as possible', sub: 'Next available class' },
              { key: '3months',   label: 'Within 3 months',     sub: 'Planning ahead' },
              { key: 'exploring', label: 'Just exploring',      sub: 'No commitment yet' },
            ].map((opt, i) => (
              <OptionCard key={opt.key} label={opt.label} sub={opt.sub}
                selected={time === opt.key}
                onClick={() => !time && handleTime(opt.key)}
                delay={150 + i * 60} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Step 3 ───────────────────────────────────────────────────────────────────
function Step3({ program, onNext, onSwitch }) {
  const data = PROGRAM_DATA[program] || PROGRAM_DATA['heavy-equipment'];
  const [showAlt, setShowAlt] = useState(false);
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 200); return () => clearTimeout(t); }, []);

  const alts = Object.entries(PROGRAM_DATA).filter(([k]) => k !== program && k !== 'unsure');

  return (
    <div style={{ animation: 'ats-in 0.4s ease both' }}>
      <AssistantMessage text="Based on your answers, here's your recommended path:" delay={0} />

      <div style={{
        opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(14px)',
        transition: 'all 0.45s cubic-bezier(.4,0,.2,1) 0.15s',
        border: `1px solid ${T.rule}`, overflow: 'hidden', marginTop: 4,
      }}>
        {/* Photo */}
        <div style={{
          height: 200,
          backgroundImage: `linear-gradient(to top, #131210 0%, rgba(19,18,16,0.4) 60%, transparent 100%), url(${data.image})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '20px 24px',
        }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.accent, letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 6px' }}>{data.tag}</p>
          <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 28, color: '#fff', letterSpacing: '-0.01em', lineHeight: 1.05, margin: 0 }}>{data.label.toUpperCase()}</h2>
        </div>

        {/* Stats table — hairline rules, numbers as heroes */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderTop: `1px solid ${T.rule}` }}>
          {[{ l: 'Duration', v: data.duration }, { l: 'Est. Salary', v: data.salary }, { l: 'Next Start', v: data.startDate }].map((s, i) => (
            <div key={s.l} style={{ padding: '16px 20px', borderRight: i < 2 ? `1px solid ${T.rule}` : 'none' }}>
              <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 20, color: '#fff', margin: '0 0 4px', letterSpacing: '-0.01em' }}>{s.v}</p>
              <p style={{ fontFamily: T.font, fontSize: 10, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>{s.l}</p>
            </div>
          ))}
        </div>

        {/* Body */}
        <div style={{ padding: '18px 24px 20px', borderTop: `1px solid ${T.rule}` }}>
          <p style={{ fontFamily: T.font, fontSize: 13, color: T.muted, lineHeight: 1.65, marginBottom: 18 }}>{data.desc}</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <PrimaryBtn onClick={onNext} style={{ flex: 2 }}>This Looks Right &rarr;</PrimaryBtn>
            <GhostBtn onClick={() => setShowAlt(a => !a)} style={{ flex: 1 }}>Other options</GhostBtn>
          </div>
        </div>
      </div>

      {showAlt && (
        <div style={{ marginTop: 2, animation: 'ats-in 0.25s ease both' }}>
          {alts.map(([key, d]) => (
            <button key={key} onClick={() => onSwitch(key)} style={{
              display: 'flex', alignItems: 'center', gap: 16, width: '100%',
              padding: '14px 16px', textAlign: 'left', background: 'none',
              border: 'none', borderBottom: `1px solid ${T.rule}`, cursor: 'pointer',
            }}>
              <div style={{ width: 48, height: 36, backgroundImage: `url(${d.image})`, backgroundSize: 'cover', backgroundPosition: 'center', flexShrink: 0 }} />
              <div>
                <p style={{ fontFamily: T.font, fontWeight: 500, fontSize: 13, color: T.text, margin: '0 0 2px' }}>{d.label}</p>
                <p style={{ fontFamily: T.font, fontSize: 11, color: T.muted, margin: 0 }}>{d.duration}  ·  {d.salary}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Step 4 ───────────────────────────────────────────────────────────────────
function Step4({ program, userType, onNext }) {
  const [files, setFiles]       = useState({});
  const [statuses, setStatuses] = useState({});

  const handleFile = (key, f) => {
    setFiles(p => ({ ...p, [key]: f }));
    setStatuses(p => ({ ...p, [key]: 'scanning' }));
    setTimeout(() => {
      setStatuses(p => ({ ...p, [key]: Math.random() > 0.2 ? 'ok' : 'blur' }));
    }, 1600);
  };

  const slots = [
    { key: 'dl',    label: "Driver's License",       required: true },
    ...(program  === 'cdl'     ? [{ key: 'dot',   label: 'DOT Physical Card',        required: true }] : []),
    ...(userType === 'veteran' ? [{ key: 'dd214', label: 'DD-214 (Member 4 Copy)',    required: true }] : []),
  ];
  const allReady = slots.every(s => statuses[s.key] === 'ok');

  return (
    <div style={{ animation: 'ats-in 0.4s ease both' }}>
      <AssistantMessage text="Let's collect your documents. I'll verify each one instantly." delay={0} />
      <div style={{ marginTop: 16 }}>
        {slots.map(s => (
          <UploadSlot key={s.key} label={s.label} required={s.required}
            file={files[s.key]} status={statuses[s.key]} onFile={f => handleFile(s.key, f)} />
        ))}
      </div>
      {!allReady && Object.values(statuses).some(s => s === 'blur') && (
        <p style={{ fontFamily: T.font, fontSize: 12, color: T.warn, margin: '4px 0 12px', letterSpacing: '0.04em' }}>
          Re-upload the flagged document to continue.
        </p>
      )}
      <div style={{ marginTop: 16 }}>
        <PrimaryBtn onClick={onNext} disabled={!allReady}>Continue &rarr;</PrimaryBtn>
      </div>
    </div>
  );
}

// ─── Step 5 — Veterans ────────────────────────────────────────────────────────
function Step5Veteran({ onDone }) {
  const [phase, setPhase]           = useState(0);
  const [branch, setBranch]         = useState(null);
  const [discharge, setDischarge]   = useState(null);
  const [months, setMonths]         = useState(24);
  const [results, setResults]       = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated]   = useState(false);

  const chapters = (() => {
    const out = [];
    if (months >= 3)  out.push({ ch: 'Chapter 33', name: 'Post-9/11 GI Bill',      detail: 'Covers 100% tuition + BAH while training', best: true });
    if (months >= 36) out.push({ ch: 'Chapter 30', name: 'Montgomery GI Bill',      detail: '$2,050/mo stipend for full-time enrollment', best: false });
    if (!out.length)  out.push({ ch: 'Chapter 35', name: 'Survivors & Dependents', detail: 'For surviving dependents of service members', best: false });
    return out;
  })();

  const generate = () => { setGenerating(true); setTimeout(() => { setGenerating(false); setGenerated(true); }, 2600); };

  return (
    <div style={{ animation: 'ats-in 0.4s ease both' }}>
      <AssistantMessage text="Let's check your GI Bill eligibility. Only takes 30 seconds." delay={0} />

      {!results ? (
        <div style={{ marginTop: 8 }}>
          <AssistantMessage text="Which branch did you serve in?" delay={500} />
          <div style={{ marginLeft: 28, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 0, marginBottom: 20 }}>
            {['Army','Navy','Air Force','Marines','Coast Guard','Space Force'].map((b, i) => (
              <OptionCard key={b} label={b} selected={branch === b}
                onClick={() => { if (!branch) { setBranch(b); setPhase(1); }}} delay={700 + i * 50} />
            ))}
          </div>

          {phase >= 1 && (
            <div style={{ animation: 'ats-in 0.3s ease both' }}>
              <AssistantMessage text="What was your discharge status?" delay={0} />
              <div style={{ marginLeft: 28, marginBottom: 20 }}>
                {['Honorable','General (Under Honorable Conditions)','Other Than Honorable'].map((d, i) => (
                  <OptionCard key={d} label={d} selected={discharge === d}
                    onClick={() => { if (!discharge) { setDischarge(d); setPhase(2); }}} delay={200 + i * 70} />
                ))}
              </div>
            </div>
          )}

          {phase >= 2 && (
            <div style={{ animation: 'ats-in 0.3s ease both' }}>
              <AssistantMessage text="How many months of active duty service?" delay={0} />
              <div style={{ marginLeft: 28, marginTop: 12 }}>
                {/* Large typographic display of the number */}
                <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 56, color: '#fff', lineHeight: 1, margin: '0 0 4px', letterSpacing: '-0.02em' }}>
                  {months >= 48 ? '48+' : months}
                  <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 16, color: T.muted, marginLeft: 10 }}>months</span>
                </p>
                <input type="range" min={0} max={48} value={months}
                  aria-label="Months of active duty service"
                  onChange={e => setMonths(+e.target.value)}
                  style={{ width: '100%', accentColor: T.accent, marginBottom: 24, marginTop: 8 }} />
                <PrimaryBtn onClick={() => setResults(true)}>Check My Eligibility &rarr;</PrimaryBtn>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ marginTop: 8, animation: 'ats-in 0.35s ease both' }}>
          <AssistantMessage
            text={`${discharge === 'Honorable' ? 'Honorable discharge — you qualify for full benefits. ' : ''}Here is what you are eligible for:`}
            delay={0} />

          <div style={{ marginLeft: 28, marginTop: 8 }}>
            {/* Definition list — Tufte-style chapter entries */}
            <dl style={{ margin: '0 0 28px', borderTop: `1px solid ${T.rule}` }}>
              {chapters.map((c, i) => (
                <div key={c.ch} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '0 24px', padding: '14px 0', borderBottom: `1px solid ${T.rule}`, animation: `ats-in 0.3s ${i * 0.07}s ease both` }}>
                  <dt>
                    <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 13, color: c.best ? T.accent : T.muted, letterSpacing: '0.06em', textTransform: 'uppercase', margin: '0 0 2px' }}>{c.ch}</p>
                    {c.best && <span style={{ fontFamily: T.font, fontSize: 9, color: T.accent, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Best match</span>}
                  </dt>
                  <dd style={{ margin: 0 }}>
                    <p style={{ fontFamily: T.font, fontWeight: 500, fontSize: 13, color: T.text, margin: '0 0 3px' }}>{c.name}</p>
                    <p style={{ fontFamily: T.font, fontSize: 12, color: T.muted, margin: 0, lineHeight: 1.5 }}>{c.detail}</p>
                  </dd>
                </div>
              ))}
            </dl>

            {/* BAH — number as the hero */}
            <div style={{ padding: '20px 0', borderBottom: `1px solid ${T.rule}`, marginBottom: 28 }}>
              <p style={{ fontFamily: T.font, fontSize: 10, color: T.muted, letterSpacing: '0.16em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                Est. Monthly Housing Allowance  ·  Sun Prairie WI 53590  ·  E-5 w/ dependents
              </p>
              <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 52, color: T.ok, lineHeight: 1, margin: '0 0 4px', letterSpacing: '-0.02em' }}>
                $1,800
                <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 16, color: T.muted, marginLeft: 8 }}>/mo</span>
              </p>
            </div>

            {!generated ? (
              <PrimaryBtn onClick={generate} disabled={generating}>
                {generating ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    <span style={{ display: 'inline-block', width: 12, height: 12, border: '1.5px solid rgba(19,18,16,0.3)', borderTopColor: '#131210', borderRadius: '50%', animation: 'ats-spin 0.7s linear infinite' }} />
                    Generating COE Pre-Fill PDF...
                  </span>
                ) : 'Generate My COE Pre-Fill \u2192'}
              </PrimaryBtn>
            ) : (
              <div style={{ padding: '24px 0', borderTop: `1px solid ${T.rule}`, animation: 'ats-in 0.35s ease both' }}>
                <p style={{ fontFamily: T.display, fontWeight: 800, fontSize: 22, color: T.ok, letterSpacing: '0.04em', margin: '0 0 8px' }}>COE PRE-FILL READY</p>
                <p style={{ fontFamily: T.font, fontSize: 13, color: T.muted, margin: '0 0 20px', lineHeight: 1.6 }}>
                  Your VA22-1990 has been pre-filled. An admissions advisor will email it within 1 business day.
                </p>
                <PrimaryBtn onClick={onDone}>Complete Enrollment &rarr;</PrimaryBtn>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Step 5 — Civilian ────────────────────────────────────────────────────────
function Step5Civilian({ program, onDone }) {
  const data = PROGRAM_DATA[program] || PROGRAM_DATA['heavy-equipment'];
  const NEXT_STEPS = [
    'Admissions advisor calls within 1 business day',
    'Program schedule and pricing sent to your email',
    'Financial aid options reviewed with you',
    'Enrollment deposit information provided',
    'Start date confirmed upon enrollment',
  ];

  return (
    <div style={{ animation: 'ats-in 0.4s ease both' }}>
      <AssistantMessage text="Your file is ready. Here is what happens next:" delay={0} />

      <div style={{ marginTop: 20, borderTop: `1px solid ${T.rule}` }}>
        {/* Program confirmation row */}
        <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0 20px', padding: '16px 0', borderBottom: `1px solid ${T.rule}` }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.muted, letterSpacing: '0.14em', textTransform: 'uppercase', margin: 0 }}>Program</p>
          <p style={{ fontFamily: T.font, fontWeight: 500, fontSize: 14, color: T.text, margin: 0 }}>{data.label}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0 20px', padding: '16px 0', borderBottom: `1px solid ${T.rule}` }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.muted, letterSpacing: '0.14em', textTransform: 'uppercase', margin: 0 }}>Starts</p>
          <p style={{ fontFamily: T.font, fontWeight: 500, fontSize: 14, color: T.text, margin: 0 }}>{data.startDate}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0 20px', padding: '16px 0', borderBottom: `1px solid ${T.rule}` }}>
          <p style={{ fontFamily: T.font, fontSize: 10, color: T.muted, letterSpacing: '0.14em', textTransform: 'uppercase', margin: 0 }}>Status</p>
          <p style={{ fontFamily: T.font, fontWeight: 500, fontSize: 14, color: T.ok, margin: 0, letterSpacing: '0.04em' }}>Application Received</p>
        </div>
      </div>

      {/* Tufte-style numbered next steps */}
      <div style={{ marginTop: 28, marginBottom: 28 }}>
        <p style={{ fontFamily: T.font, fontSize: 10, color: T.dim, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 16 }}>Next steps</p>
        <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {NEXT_STEPS.map((item, i) => (
            <li key={i} style={{ display: 'flex', gap: 16, padding: '10px 0', borderBottom: `1px solid ${T.rule}`, animation: `ats-in 0.25s ${0.1 + i * 0.06}s ease both` }}>
              <span style={{ fontFamily: T.display, fontWeight: 800, fontSize: 13, color: T.accent, minWidth: 20, flexShrink: 0 }}>{i + 1}</span>
              <span style={{ fontFamily: T.font, fontSize: 13, color: T.muted, lineHeight: 1.5 }}>{item}</span>
            </li>
          ))}
        </ol>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <a href="tel:8003837364" style={{ flex: 1, fontFamily: T.display, fontWeight: 800, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '14px 0', background: T.accent, color: '#131210', textAlign: 'center', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Call (800) 383-7364
        </a>
        <GhostBtn onClick={onDone} style={{ flex: 1 }}>Back to Home</GhostBtn>
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function Onboard({ onBack, onNavigate }) {
  const [step, setStep]         = useState(1);
  const [stepKey, setStepKey]   = useState(0);
  const [userType, setUserType] = useState(null);
  const [program, setProgram]   = useState(null);
  const [contact, setContact]   = useState(null);

  useAbandonDetection({ contact, step, program, userType });

  useSEO({
    title: 'Start Enrollment — ATS Heavy Equipment & CDL Training',
    description: 'Begin your enrollment at Associated Training Services. Choose your program, verify GI Bill eligibility, and get certified in as little as 4 weeks. (800) 383-7364.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://www.operator-school.com/#enroll',
      name: 'Start Enrollment — Associated Training Services',
      description: 'Enroll in heavy equipment operator, crane operator, or CDL truck driving programs at ATS. GI Bill approved. Placement support included.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.operator-school.com/' },
          { '@type': 'ListItem', position: 2, name: 'Start Enrollment' },
        ],
      },
    },
  });

  const go = (s) => { setStepKey(k => k + 1); setStep(s); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div style={{ minHeight: '100vh', background: T.bg, color: '#fff' }}>
      {/* Styles */}
      <style>{`
        @keyframes ats-in   { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:none } }
        @keyframes ats-scan { 0% { left:-35% } 100% { left:140% } }
        @keyframes ats-spin { to { transform:rotate(360deg) } }

        input[type=range] { height: 2px; }
        input::placeholder { color: rgba(255,255,255,0.2); }
        * { box-sizing: border-box; }
      `}</style>

      {/* Nav */}
      <nav aria-label="Page navigation" style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(19,18,16,0.95)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderBottom: `1px solid ${T.rule}`, padding: '14px 28px' }}>
        <div style={{ maxWidth: 640, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 24 }}>
          <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: T.font, fontSize: 12, color: T.muted, background: 'none', border: 'none', cursor: 'pointer', padding: 0, letterSpacing: '0.06em', flexShrink: 0 }}>
            <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            Back
          </button>
          <img src={`${BASE}logo.png`} alt="ATS" style={{ height: 36, width: 36, objectFit: 'contain', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <StepBar current={step} total={5} />
          </div>
          <a href="tel:8003837364" style={{ fontFamily: T.font, fontWeight: 500, fontSize: 12, color: T.accent, textDecoration: 'none', flexShrink: 0, letterSpacing: '0.06em' }}>
            (800) 383-7364
          </a>
        </div>
      </nav>

      {/* Content */}
      <main id="main-content">
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '52px 24px 80px' }} key={stepKey}>
        {step === 1 && <Step1 onNext={(t, c) => { setUserType(t); setContact(c); go(2); }} />}
        {step === 2 && <Step2 onNext={({ program: p }) => { setProgram(p); go(3); }} />}
        {step === 3 && <Step3 program={program} onNext={() => go(4)} onSwitch={p => { setProgram(p); setStepKey(k => k + 1); }} />}
        {step === 4 && <Step4 program={program} userType={userType} onNext={() => go(5)} />}
        {step === 5 && userType === 'veteran'  && <Step5Veteran onDone={onBack} />}
        {step === 5 && userType === 'civilian' && <Step5Civilian program={program} onDone={onBack} />}
      </div>

      </main>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${T.rule}`, padding: '20px 28px' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: T.font, fontSize: 11, color: T.dim, margin: 0 }}>
            &copy; 2026 Associated Training Services
          </p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { label: 'Privacy Policy',   page: 'privacy' },
              { label: 'Terms of Service', page: 'terms' },
              { label: 'Accessibility',    page: 'accessibility' },
            ].map((l) => (
              <button type="button" key={l.page} onClick={() => onNavigate(l.page)}
                style={{ fontFamily: T.font, fontSize: 11, color: T.dim, background: 'none', border: 'none', cursor: 'pointer', padding: 0, transition: 'color .15s' }}
                onMouseEnter={(e) => e.currentTarget.style.color = T.muted}
                onMouseLeave={(e) => e.currentTarget.style.color = T.dim}
              >{l.label}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
