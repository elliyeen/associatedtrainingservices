# Associated Training Services

Marketing and enrollment website for **Associated Training Services (ATS)** — a family-owned vocational school in Sun Prairie, Wisconsin, offering heavy equipment operator, crane operator, and CDL truck driving programs since 1959.

Live site: [operator-school.com](https://www.operator-school.com)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite 8 |
| Styling | Tailwind CSS 3 |
| Fonts | Noto Sans (Google Fonts) |
| Backend | Node.js + Express 5 |
| Email nudges | Resend API |
| SMS nudges | Twilio |
| Deployment (frontend) | GitHub Pages |
| Deployment (backend) | Render / Railway |

---

## Project Structure

```
/
├── index.html              # Entry HTML — full SEO meta, OG, JSON-LD base schemas
├── vite.config.js          # Vite config with API proxy for local dev
├── tailwind.config.js
├── public/
│   ├── sitemap.xml         # XML sitemap for all pages
│   ├── robots.txt          # Crawler rules + sitemap reference
│   ├── logo.png
│   ├── hero.jpg
│   ├── veterans.jpg
│   ├── equip.jpg
│   ├── crane.jpg
│   └── cdl.jpg
├── src/
│   ├── main.jsx            # React root
│   ├── App.jsx             # Home page + SPA router (state-based)
│   ├── About.jsx           # About / school history
│   ├── Hiring.jsx          # Hire operators / instructor applications
│   ├── Onboard.jsx         # 5-step enrollment wizard
│   ├── Privacy.jsx         # Privacy Policy
│   ├── Terms.jsx           # Terms of Service
│   ├── Accessibility.jsx   # Accessibility Statement
│   └── useSEO.js           # SEO/AEO hook — title, meta, OG, JSON-LD per page
├── server/
│   ├── index.js            # Express server — /api/v1/abandon endpoint
│   └── nudge.js            # Email + SMS nudge scheduler (Resend + Twilio)
└── agents/                 # Itqān agent team (Claude Code skill files)
```

---

## Pages

| Page | Route (state) | Description |
|---|---|---|
| Home | `home` | Hero, programs, veterans section, lead form |
| About | `about` | School history, founding story, mission |
| Hire Instructors | `hiring` | Employer placement + instructor application form |
| Start Enrollment | `onboard` | 5-step enrollment wizard with abandon detection |
| Privacy Policy | `privacy` | Data collection and usage policy |
| Terms of Service | `terms` | Enrollment terms, tuition, refund policy |
| Accessibility | `accessibility` | WCAG 2.1 AA commitment + accommodation contact |

---

## SEO / AEO

- **`index.html`** — static base meta, Open Graph, Twitter Card, canonical, and `#site-ld` JSON-LD (`VocationalSchool` + `EducationalOrganization` + `LocalBusiness` + `WebSite`)
- **`src/useSEO.js`** — dynamic hook that updates title, description, OG, Twitter Card, robots, canonical, and `#page-ld` JSON-LD on every page navigation
- **Home `#page-ld`** — `FAQPage` (7 structured Q&As for AI Overview / AEO) + `ItemList` of 3 `Course` schemas
- **Interior pages** — `AboutPage` / `WebPage` + `BreadcrumbList`
- **Legal pages** — `noindex, nofollow`
- **`public/sitemap.xml`** — all indexable pages with priorities
- **`public/robots.txt`** — allow all crawlers, sitemap reference

---

## Local Development

```bash
# Install dependencies
npm install

# Start frontend (http://localhost:5173)
npm run dev

# Start backend (http://localhost:3001) — separate terminal
node server/index.js
```

The Vite dev server proxies `/api/*` to `http://localhost:3001` automatically.

---

## Build

```bash
npm run build
# Output: dist/
```

---

## Backend Environment Variables

Create `server/.env` before running the retention server in production:

```env
PORT=3001
ALLOWED_ORIGIN=https://www.operator-school.com

# Resend — email nudges (https://resend.com)
RESEND_API_KEY=re_...

# Twilio — SMS nudges (optional)
TWILIO_SID=AC...
TWILIO_TOKEN=...
TWILIO_FROM=+1...

# ATS config
ATS_FROM_EMAIL=admissions@operator-school.com
ATS_ENROLL_URL=https://www.operator-school.com
```

If `RESEND_API_KEY` is not set, nudge payloads are logged to stdout only (safe for local dev).

> **Production note:** The nudge scheduler uses `setTimeout`. For production, replace with a proper queue (Inngest, Bull, Upstash QStash) to survive process restarts.

---

## Deployment

### Frontend — GitHub Pages

```bash
npm run build
# Deploy dist/ to gh-pages branch (handled by CI)
```

### Backend — Render / Railway

Deploy `server/` as a Node.js web service. Set all environment variables from the table above. The frontend's abandon detection (`/api/v1/abandon`) must point to the deployed backend URL in production.

---

## Design Tokens

```
--yellow:  #FFC72C   Primary CTA (dark backgrounds)
--dark:    #1C1917   Primary background / text
--bg:      #FAFAFA   Page background
--surface: #FFFFFF   Card / surface
--muted:   rgba(26,26,26,0.52)
--dim:     rgba(26,26,26,0.32)
```

Font: **Noto Sans** (300 / 400 / 500 / 700 / 800 / 900)

---

## Contact

Associated Training Services
7132 Elder Lane, Sun Prairie, WI 53590
(800) 383-7364 · admissions@operator-school.com
