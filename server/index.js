// ATS Retention Server — receives abandon signals and schedules nudges
// Run: node server/index.js
// Requires: npm install express cors

import express from 'express';
import cors    from 'cors';
import { scheduleNudge } from './nudge.js';

const PORT = process.env.PORT || 3001;
const app  = express();

app.use(cors({ origin: process.env.ALLOWED_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
app.use(express.text()); // for sendBeacon (text/plain Content-Type)

// ─── Parse sendBeacon payloads (browser sends as text/plain) ────────────────
app.use((req, _res, next) => {
  if (typeof req.body === 'string') {
    try { req.body = JSON.parse(req.body); } catch {}
  }
  next();
});

// ─── POST /api/v1/abandon ───────────────────────────────────────────────────
// Body: { name, email, phone?, program, step, userType, timestamp }
app.post('/api/v1/abandon', async (req, res) => {
  const { name, email, phone, program, step, userType, timestamp } = req.body || {};

  if (!email) {
    return res.status(400).json({ error: 'email required' });
  }

  console.log(`[abandon] ${new Date().toISOString()} — ${email} | step=${step} | program=${program}`);

  try {
    scheduleNudge({ name, email, phone, program, step, userType });
    res.json({ ok: true });
  } catch (err) {
    console.error('[abandon] scheduleNudge error:', err);
    res.status(500).json({ error: 'internal error' });
  }
});

// ─── Health check ────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok', ts: Date.now() }));

app.listen(PORT, () => {
  console.log(`[server] ATS retention server running on http://localhost:${PORT}`);
});
