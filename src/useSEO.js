import { useEffect } from 'react';

const SITE_URL  = 'https://www.operator-school.com';
const SITE_NAME = 'Associated Training Services';
const OG_IMAGE  = `${SITE_URL}/hero.jpg`;

/* ── DOM helpers ──────────────────────────────────────────────────────────── */

function setMeta(attrKey, attrVal, content) {
  let el = document.querySelector(`meta[${attrKey}="${attrVal}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrKey, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id, data) {
  let el = document.querySelector(`#${id}`);
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function removeJsonLd(id) {
  document.querySelector(`#${id}`)?.remove();
}

/* ── Hook ─────────────────────────────────────────────────────────────────── */

/**
 * useSEO — updates document head on every page navigation.
 *
 * @param {object} opts
 * @param {string}  opts.title        Page title (site name appended automatically)
 * @param {string}  opts.description  Meta description (≤160 chars recommended)
 * @param {boolean} [opts.noindex]    true for legal/utility pages
 * @param {string}  [opts.canonical]  Canonical URL (defaults to SITE_URL)
 * @param {object}  [opts.schema]     JSON-LD object for this page
 */
export function useSEO({ title, description, noindex = false, canonical = SITE_URL, schema = null }) {
  // Serialize schema for stable dep comparison (avoids re-runs on every render)
  const schemaStr = schema ? JSON.stringify(schema) : null;

  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`;

    /* ── Title ── */
    document.title = fullTitle;

    /* ── Standard meta ── */
    setMeta('name', 'description', description);
    setMeta('name', 'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    );

    /* ── Canonical ── */
    setLink('canonical', canonical);

    /* ── Open Graph ── */
    setMeta('property', 'og:type',        'website');
    setMeta('property', 'og:site_name',   SITE_NAME);
    setMeta('property', 'og:title',       fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url',         canonical);
    setMeta('property', 'og:image',       OG_IMAGE);
    setMeta('property', 'og:image:width',  '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:alt',    'Associated Training Services — heavy equipment training facility');

    /* ── Twitter / X Card ── */
    setMeta('name', 'twitter:card',        'summary_large_image');
    setMeta('name', 'twitter:site',        '@equipmentschool');
    setMeta('name', 'twitter:title',       fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image',       OG_IMAGE);

    /* ── Page-level JSON-LD (AEO) ── */
    if (schemaStr) {
      setJsonLd('page-ld', JSON.parse(schemaStr));
    } else {
      removeJsonLd('page-ld');
    }
  }, [title, description, noindex, canonical, schemaStr]);
}
