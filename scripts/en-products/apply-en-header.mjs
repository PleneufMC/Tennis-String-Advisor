#!/usr/bin/env node
/**
 * Pose le bandeau unique (`en-header.mjs`) dans les pages anglaises écrites à la main : `public/en/*.html` et
 * `public/en/blog/*.html`. Les fiches générées le reçoivent du générateur.
 *
 * Usage : node scripts/en-products/apply-en-header.mjs            réécrit les pages
 *         node scripts/en-products/apply-en-header.mjs --check    échoue si une page porte un autre bandeau
 *
 * Le lien vers la page française est lu dans la page : `<link rel="alternate" hreflang="fr">`, sinon l'ancien lien
 * « FR » du bandeau, sinon l'accueil. Rien d'autre que le bloc `<header>…</header>` n'est touché.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { enHeader } from './en-header.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = 'https://tennisstringadvisor.org';
const ACTIVE = { 'index.html': 'home', 'racquets.html': 'racquets', 'strings.html': 'strings', 'compare.html': 'compare', 'rcs-calculator.html': 'rcs' };
const SESSION = new Set(['account.html', 'setups.html']);
const check = process.argv.includes('--check');

const pages = [
  ...readdirSync(path.join(root, 'public/en')).filter((f) => f.endsWith('.html')).map((f) => ['public/en/' + f, ACTIVE[f] ?? '', f]),
  ...readdirSync(path.join(root, 'public/en/blog')).filter((f) => f.endsWith('.html')).map((f) => ['public/en/blog/' + f, 'blog', f]),
];
let changed = 0;
const drift = [];
for (const [rel, active, name] of pages) {
  const file = path.join(root, rel);
  const html = readFileSync(file, 'utf8');
  const m = /^[ \t]*<header\b[\s\S]*?<\/header>/m.exec(html);
  if (!m) { drift.push(`${rel} : aucun bandeau <header>`); continue; }
  const alt = /<link rel="alternate" hreflang="fr" href="([^"]+)"/.exec(html)?.[1];
  const old = /href="(\/[^"]*)"[^>]*>(?:\s|<span>|🇫🇷)*FR\b/.exec(m[0])?.[1];
  const frHref = alt ? alt.replace(SITE, '') || '/' : old ?? '/';
  const next = enHeader({ active, frHref, theme: /\/js\/theme\.js/.test(html), account: SESSION.has(name) && !rel.includes('/blog/') ? 'session' : 'link' });
  if (m[0] === next) continue;
  if (check) { drift.push(`${rel} : bandeau différent du bandeau unique (relancer apply-en-header.mjs)`); continue; }
  writeFileSync(file, html.slice(0, m.index) + next + html.slice(m.index + m[0].length));
  changed += 1;
}
if (drift.length) { drift.forEach((d) => console.error('ECHEC ' + d)); process.exit(1); }
console.log(check ? `bandeau EN : ${pages.length} pages conformes` : `bandeau EN : ${changed} page(s) réécrite(s) sur ${pages.length}`);
