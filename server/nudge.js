// Nudge scheduler — queues timed email + SMS nudges for abandoned enrollments
// Set env vars in server/.env (or process.env):
//   RESEND_API_KEY   — https://resend.com
//   TWILIO_SID / TWILIO_TOKEN / TWILIO_FROM — optional SMS
//   ATS_FROM_EMAIL   — defaults to admissions@operator-school.com
//   ATS_ENROLL_URL   — public URL of the wizard (for the CTA link in emails)

const PROGRAM_LABELS = {
  'heavy-equipment': 'Heavy Equipment Operator',
  crane:             'Crane Operator',
  cdl:               'Class-A CDL Truck Driving',
  unsure:            'Heavy Equipment Operator',
};

const ATS_PHONE    = '(800) 383-7364';
const ATS_FROM     = process.env.ATS_FROM_EMAIL || 'admissions@operator-school.com';
const ENROLL_URL   = process.env.ATS_ENROLL_URL || 'https://operator-school.com/enroll';

// ─── Message templates ────────────────────────────────────────────────────────
function buildEmailHtml({ name, program, step }) {
  const prog   = PROGRAM_LABELS[program] || 'your program';
  const first  = name?.split(' ')[0] || 'there';

  const bodyByStep = {
    2: `You picked your track but didn't finish — we can help you choose between Heavy Equipment, Crane Operation, and CDL. It takes less than 2 minutes to complete.`,
    3: `We matched you with the <strong>${prog}</strong> program. Your spot isn't locked in yet — just a few documents away.`,
    4: `You're <strong>one step away</strong> from completing your ${prog} application. All that's left is uploading your documents.`,
    5: `You made it to the GI Bill check but didn't finish. Let us handle the paperwork — you may qualify for <strong>$1,800/mo in housing allowance</strong> while you train.`,
  };

  const body = bodyByStep[step] || `You started an application for <strong>${prog}</strong> but didn't finish.`;

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#1c1917;font-family:system-ui,-apple-system,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#1c1917;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#232018;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.06);">
        <!-- Header -->
        <tr>
          <td style="background:#FFC72C;padding:20px 32px;">
            <span style="font-size:22px;font-weight:900;color:#1c1917;letter-spacing:-0.02em;">ATS</span>
            <span style="font-size:11px;font-weight:700;color:rgba(28,25,23,0.6);letter-spacing:0.15em;text-transform:uppercase;margin-left:10px;">Associated Training Services</span>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:36px 32px;">
            <p style="color:rgba(255,255,255,0.5);font-size:12px;letter-spacing:0.15em;text-transform:uppercase;margin:0 0 16px;">Your application is waiting</p>
            <h1 style="color:#ffffff;font-size:26px;font-weight:900;letter-spacing:-0.02em;line-height:1.2;margin:0 0 16px;">Hey ${first}, you're almost there.</h1>
            <p style="color:rgba(255,255,255,0.6);font-size:15px;line-height:1.7;margin:0 0 28px;">${body}</p>
            <a href="${ENROLL_URL}" style="display:inline-block;background:#FFC72C;color:#1c1917;font-weight:800;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;padding:14px 32px;border-radius:6px;text-decoration:none;">
              Continue My Application →
            </a>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="padding:20px 32px;border-top:1px solid rgba(255,255,255,0.06);">
            <p style="color:rgba(255,255,255,0.25);font-size:12px;margin:0;">
              Questions? Call us at <a href="tel:8003837364" style="color:#FFC72C;">${ATS_PHONE}</a> or reply to this email.<br>
              7132 Elder Lane, Sun Prairie, WI 53590 &nbsp;·&nbsp;
              <a href="#" style="color:rgba(255,255,255,0.3);">Unsubscribe</a>
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function buildSmsText({ name, program, step }) {
  const prog  = PROGRAM_LABELS[program] || 'your program';
  const first = name?.split(' ')[0] || 'there';

  const msgs = {
    2: `Hey ${first}, you started enrolling at ATS but didn't finish. We can help you pick — Heavy Equipment, Crane, or CDL. Call ${ATS_PHONE} or continue: ${ENROLL_URL}`,
    3: `Hey ${first}, we matched you with ${prog} at ATS. Your spot isn't locked in yet. Finish in 2 min: ${ENROLL_URL} or call ${ATS_PHONE}`,
    4: `Hey ${first}, you're one step away from completing your ${prog} application at ATS. Just need your documents. Continue: ${ENROLL_URL}`,
    5: `Hey ${first}, finish your GI Bill check at ATS — you may qualify for $1,800/mo housing while you train. Continue: ${ENROLL_URL}`,
  };

  return msgs[step] || `Hey ${first}, your ATS application for ${prog} is waiting. Continue: ${ENROLL_URL}`;
}

// ─── Senders ──────────────────────────────────────────────────────────────────
async function sendEmail({ to, name, program, step }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log('[nudge] No RESEND_API_KEY — email logged only');
    console.log(`[nudge] Email to: ${to}\nSubject: Hey ${name?.split(' ')[0] || 'there'}, your ATS application is waiting`);
    return;
  }

  const first   = name?.split(' ')[0] || 'there';
  const subject = `Hey ${first}, your ATS application is waiting`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from:    `ATS Admissions <${ATS_FROM}>`,
      to:      [to],
      subject,
      html:    buildEmailHtml({ name, program, step }),
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error('[nudge] Resend error:', err);
  } else {
    console.log(`[nudge] Email sent → ${to}`);
  }
}

async function sendSms({ to, name, program, step }) {
  const sid   = process.env.TWILIO_SID;
  const token = process.env.TWILIO_TOKEN;
  const from  = process.env.TWILIO_FROM;

  if (!sid || !token || !from) {
    console.log('[nudge] Twilio not configured — SMS logged only');
    console.log(`[nudge] SMS to: ${to}\n${buildSmsText({ name, program, step })}`);
    return;
  }

  const body = buildSmsText({ name, program, step });
  const auth = Buffer.from(`${sid}:${token}`).toString('base64');

  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: 'POST',
    headers: { 'Authorization': `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ To: to, From: from, Body: body }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error('[nudge] Twilio error:', err);
  } else {
    console.log(`[nudge] SMS sent → ${to}`);
  }
}

// ─── Scheduler ────────────────────────────────────────────────────────────────
// In production replace setTimeout with a proper queue (Bull, Inngest, etc.)
// Delays: 30 min + 24 hr
const DELAYS_MS = [30 * 60 * 1000, 24 * 60 * 60 * 1000];

export function scheduleNudge({ name, email, phone, program, step, userType }) {
  console.log(`[nudge] Scheduling nudges for ${email} (step=${step}, program=${program})`);

  DELAYS_MS.forEach((delay, i) => {
    setTimeout(async () => {
      console.log(`[nudge] Firing nudge #${i + 1} for ${email}`);
      const tasks = [sendEmail({ to: email, name, program, step })];
      if (phone) tasks.push(sendSms({ to: phone, name, program, step }));
      await Promise.allSettled(tasks);
    }, delay);
  });
}
