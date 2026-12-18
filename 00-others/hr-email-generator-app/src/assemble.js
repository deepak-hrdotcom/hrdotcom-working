// Builds the final email HTML for the wizard: template (or client-branded variant),
// filled fields, client font, and a recipe comment that later series emails read back.

import { TEMPLATES, buildVariant, assembleCustom, HOST_CARD, CREDIT_HTML_BLOCK } from './templates';
import { renderEmail, DEFAULT_INTRO_CSS } from './render';
import { paletteFromBrand, applyBrandFont } from './brand';

export const CREDIT_OPTIONS = ['0.5 HR Credit', '1 HR Credit', '1 BUSINESS Credit', '1 GLOBAL Credit'];

export function variantFor(eventType, variantIndex, brand) {
  return brand ? buildVariant(eventType, variantIndex, paletteFromBrand(brand)) : TEMPLATES[eventType].variants[variantIndex];
}

export function emailFields({ eventType, webcast, details, copy, subjectLines }) {
  const hosts = (webcast.hosts || []).filter((h) => h.name || h.image).slice(0, 5)
    .map((h) => ({ name: h.name || '', title: h.title || '', image: h.image || '', alt: h.name || '' }));
  const learnings = copy?.learnings || [];
  return {
    subject: (subjectLines || []).join(' | '),
    preheader: copy?.preheader || '',
    logo: webcast.sponsorLogo || '',
    logoAlt: webcast.sponsorName || '',
    logoHeight: details.logoHeight || '40',
    badge: details.badge || '',
    title: webcast.title || '',
    dateTime: eventType === 'ondemand' ? '' : (webcast.dateTime || ''),
    intro: copy?.intro || '',
    learn1: learnings[0] || '',
    learn2: learnings[1] || '',
    learn3: learnings[2] || '',
    learn4: learnings[3] || '',
    apShortcode: details.apShortcode || '',
    veName: details.veName || '',
    veShortcode: details.veShortcode || '',
    creditValue: details.credit || '',
    showCredits: !!details.credit && !details.hideCredits,
    hosts: hosts.length ? hosts : [{ name: '', title: '', image: '', alt: '' }],
  };
}

// The design an email is built from: the template (in client colors if any) or a new design
export function baseVariant({ eventType, variantIndex, brand, custom }) {
  return custom
    ? assembleCustom(eventType, brand ? paletteFromBrand(brand) : undefined, custom.middle, custom.hostCard, custom.css)
    : variantFor(eventType, variantIndex, brand);
}

// ---------------------------------------------------------------- design tweaks
// Fine-tuning asked for on the review screen ("smaller title", "bigger speaker photos") is kept as
// find/replace edits on this email's copy of the design. Templates never change. Edits are re-applied
// in order on every render, so copy and detail edits still flow in; an edit whose text is no longer
// there (for example after a branding change) is skipped and counted.

// The editable pieces of a design. Intro paragraph styles live outside the HTML (render.js builds them).
export function designParts(variant) {
  const parts = {
    html: variant.html,
    hostCard: variant.hostCard || HOST_CARD,
    creditHtml: variant.creditHtml || CREDIT_HTML_BLOCK,
    introBody: variant.introStyle?.body || DEFAULT_INTRO_CSS,
  };
  if (variant.introStyle?.lead) parts.introLead = variant.introStyle.lead;
  if (variant.introStyle?.dropCap) parts.introDropCap = variant.introStyle.dropCap;
  return parts;
}

export function applyEdits(parts, edits) {
  const out = { ...parts };
  let skipped = 0;
  for (const e of edits || []) {
    if (typeof out[e.part] !== 'string' || !e.find || !out[e.part].includes(e.find)) { skipped += 1; continue; }
    out[e.part] = out[e.part].replaceAll(e.find, e.replace);
  }
  return { parts: out, skipped };
}

// tweaks: [{ request, summary, edits: [{ part, find, replace }] }]
export function applyTweaks(variant, tweaks) {
  if (!tweaks?.length) return { variant, skipped: 0 };
  const base = designParts(variant);
  const { parts, skipped } = applyEdits(base, tweaks.flatMap((t) => t.edits));
  let { introStyle } = variant;
  if (['introBody', 'introLead', 'introDropCap'].some((k) => parts[k] !== base[k])) {
    introStyle = { ...(introStyle || {}), body: parts.introBody };
    if (parts.introLead) introStyle.lead = parts.introLead;
    if (parts.introDropCap) introStyle.dropCap = parts.introDropCap;
  }
  return { variant: { ...variant, html: parts.html, hostCard: parts.hostCard, creditHtml: parts.creditHtml, introStyle }, skipped };
}

// No credit section: also remove its CSS (selectors with a credit- class; rules left empty go)
function dropCreditCss(html) {
  return html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, (block) => block.replace(/([^{}]+)\{([^{}]*)\}/g, (rule, sel, body) => {
    if (/^\s*@/.test(sel) || !/credit-/.test(sel)) return rule;
    const keep = sel.split(',').filter((s) => !/credit-/.test(s));
    return keep.length ? `${keep.join(',')}{${body}}` : '';
  }).replace(/@media[^{}]*\{\s*\}/g, ''));
}

// recipe: plain object saved inside the email so the next email in the series can avoid repeating it
// custom: a brand-new design from Claude ({ middle, css, hostCard }); used instead of the template
// tweaks: this email's own design edits (see applyTweaks)
export function buildEmailHtml({ eventType, variantIndex, brand, custom, tweaks, fields, recipe }) {
  const { variant } = applyTweaks(baseVariant({ eventType, variantIndex, brand, custom }), tweaks);
  let html = renderEmail(variant, fields);
  if (brand) html = applyBrandFont(html, { family: brand.fontFamily, serif: brand.serif, cssUrl: brand.googleFontsUrl });
  if (!fields.showCredits) html = dropCreditCss(html);
  if (recipe) {
    const json = JSON.stringify(recipe).replace(/--/g, '-\\u002d').replace(/>/g, '\\u003e');
    html = html.replace('</head>', `    <!-- HRCOM-RECIPE ${json} -->\n</head>`);
  }
  // Drop indentation and blank lines: smaller file, same rendering
  return html.split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
}
