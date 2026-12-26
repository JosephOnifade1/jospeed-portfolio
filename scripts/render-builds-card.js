// Static 1200×630 preview of the directory, not a product launch announcement.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { cardSize } from '../src/data/brand.js';
import { BUILDS, BUILDS_CARD, FEATURED_BUILDS } from '../src/data/builds.js';
import { profile } from '../src/data/profile.js';
import { escapeHtml as esc } from '../src/seo/pageHead.js';
import { wordmark } from './brand-mark.js';

const { width, height } = cardSize;
const folio = (n) => String(n).padStart(2, '0');
// Reserve the right column for up to four legible names; keep the total clear
// if the directory later outgrows the space on a social card.
const shown = FEATURED_BUILDS.slice(0, 4);
const indexLabel = shown.length < FEATURED_BUILDS.length
  ? `${shown.length} OF ${FEATURED_BUILDS.length} VENTURES` : 'FOUNDER-LED VENTURES';
const featured = shown.map(({ name }, i) => {
  const y = 257 + 60 * i;
  return `<path d="M825 ${y - 34}h315" stroke="#50564c"/>
    <text x="825" y="${y}" fill="#bac1ad" font-family="monospace" font-size="17">${folio(i + 1)}</text>
    <text x="868" y="${y}" font-size="${Math.min(30, 400 / name.length)}" fill="#eeeede">${esc(name.toUpperCase())}</text>`;
}).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="#171a16"/>
  ${wordmark(57, 77, 40)}
  <g font-family="DejaVu Sans, sans-serif">
    <text x="1142" y="73" text-anchor="end" fill="#d0d3c8" font-family="monospace" font-size="21" letter-spacing="2">/BUILDS</text>
    <path d="M57 111h1085" stroke="#53584e"/>
    <text x="58" y="172" font-family="monospace" font-size="18" letter-spacing="2" fill="#d8f36a">FOUNDER DIRECTORY</text>
    <text x="52" y="293" font-size="105" font-weight="bold" letter-spacing="-6" fill="#f5f4ee">Things I’m</text>
    <text x="55" y="412" font-family="DejaVu Serif, serif" font-size="118" font-style="italic" letter-spacing="-6" fill="#e5ebc7">building.</text>
    <text x="825" y="195" font-family="monospace" font-size="17" letter-spacing="1.7" fill="#c6cabd">${indexLabel}</text>${featured}
    <rect y="481" width="1200" height="149" fill="#f5f2e9"/>
    <text x="57" y="548" font-size="32" font-weight="bold" fill="#232722">${esc(profile.name)}</text>
    <text x="58" y="583" font-size="21" fill="#4f574a">Independent founder &amp; builder</text>
    <text x="1142" y="563" text-anchor="end" font-family="monospace" font-size="22" fill="#4f574a">${folio(BUILDS.length)} ENTRIES</text>
  </g>
</svg>`;
const target = path.join('public', BUILDS_CARD);
await fs.mkdir(path.dirname(target), { recursive: true });
await sharp(Buffer.from(svg)).jpeg({ quality: 88, mozjpeg: true }).toFile(target);
console.log(target);
