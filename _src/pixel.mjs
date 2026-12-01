// Puts the Meta pixel on every public page (staged 12/1/2026, town hall #19). Idempotent; build.mjs runs it before the sitemap.
//   node _src/pixel.mjs      apply to the whole site
// Each page's security policy gets only Meta's two hosts; the privacy page and the Google verification file are left alone.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const TAG = '<script src="/js/px.js" defer></script>';
const SKIP = /(^|\/)(privacy\/index\.html|google[0-9a-f]+\.html)$/;
export function applyPixel(root) {
  let n = 0;
  const walk = d => readdirSync(d).forEach(f => {
    const p = path.join(d, f);
    if (f.startsWith('_') || f.startsWith('.') || f === 'node_modules') return;
    if (statSync(p).isDirectory()) return walk(p);
    if (!f.endsWith('.html') || SKIP.test(path.relative(root, p))) return;
    let h = readFileSync(p, 'utf8'); const before = h;
    h = h.replace(/content="default-src[^"]*"/, csp => {
      if (!csp.includes('connect.facebook.net')) csp = csp.replace(/script-src [^;]*/, m => m + ' https://connect.facebook.net');
      if (!/img-src [^;]*facebook/.test(csp)) csp = csp.replace(/img-src [^;]*/, m => m + ' https://www.facebook.com');
      if (!/connect-src [^;]*facebook/.test(csp)) csp = csp.replace(/connect-src [^;]*/, m => m + ' https://www.facebook.com https://connect.facebook.net');
      return csp;
    });
    if (!h.includes(TAG)) h = h.replace('</body>', TAG + '\n</body>');
    if (h !== before) { writeFileSync(p, h); n++; }
  });
  walk(root); return n;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log('pixel on', applyPixel(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')), 'pages changed');
