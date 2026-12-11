/** Run after next build. Checks the exported static site without additional dependencies. */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, relative, sep } from 'node:path';

const out = resolve('out');
const origin = 'https://mohammed-tariq-portfolio.netlify.app';
const errors = [];
const htmlCache = new Map();
function need(condition, message) { if (!condition) errors.push(message); }
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}
function htmlAt(file) {
  if (!htmlCache.has(file)) htmlCache.set(file, readFileSync(file, 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, ''));
  return htmlCache.get(file);
}
function targetFor(pathname) {
  const path = resolve(out, '.' + decodeURIComponent(pathname));
  if (path !== out && !path.startsWith(out + sep)) return null;
  if (existsSync(path)) {
    if (statSync(path).isDirectory()) return existsSync(join(path, 'index.html')) ? join(path, 'index.html') : null;
    return path;
  }
  if (existsSync(path + '.html')) return path + '.html';
  if (existsSync(join(path, 'index.html'))) return join(path, 'index.html');
  return null;
}
if (!existsSync(join(out, 'index.html'))) throw new Error('out/index.html missing. Run npm run build first.');
const home = htmlAt(join(out,'index.html'));
for (const id of ['home','expertise','projects','about','background','contact']) need(home.includes(`id="${id}"`), `Homepage missing section: ${id}`);
for (const slug of ['aquamind-ai','yemen-opportunity-navigator','madinah-crowd-prediction','house-price-prediction-aden','yemen-opportunities-portal']) {
  need(existsSync(join(out,'projects',slug,'index.html')), `Missing case-study export: ${slug}`);
  need(existsSync(join(out,'architecture',slug+'.webp')), `Missing original project image: ${slug}`);
}
for (const image of ['cover','closeup','city','studio']) need(existsSync(join(out,'editorial',image+'.webp')), `Missing portrait: ${image}`);
for (const asset of ['mt-icon.svg','Mohammed-Tariq-Resume.pdf']) need(existsSync(join(out,asset)), `Missing original asset: ${asset}`);
need((home.match(/class="ed-discipline"/g)||[]).length===6,'Expected six skill controls.');
need((home.match(/class="ed-project(?:\s+ed-project-reversed)?\s*"/g)||[]).length===5,'Expected five editorial project spreads.');
let checked=0, external=0;
for (const file of walk(out).filter(p=>p.endsWith('.html'))) {
  const html = htmlAt(file);
  const rel = relative(out,file).split(sep).join('/').replace(/index\.html$/, '');
  const base = new URL('/'+rel,origin);
  for (const match of html.matchAll(/\b(?:href|src)="([^"<>]*)"/g)) {
    const raw=match[1].replaceAll('&amp;','&');
    if (!raw || /^(?:mailto:|tel:|data:|javascript:|blob:)/i.test(raw)) continue;
    let url; try { url = new URL(raw,base); } catch { errors.push(`${rel}: invalid link ${raw}`); continue; }
    if (url.origin !== origin) { external++; continue; }
    let target;
    try { target = targetFor(url.pathname); } catch { errors.push(`${rel}: invalid URL encoding ${raw}`); continue; }
    checked++;
    if (!target) { errors.push(`${rel || 'index.html'}: missing internal target ${raw}`); continue; }
    if (url.hash.length>1 && target.endsWith('.html')) {
      let id;
      try { id = decodeURIComponent(url.hash.slice(1)); } catch { errors.push(`${rel}: invalid fragment ${raw}`); continue; }
      if (!htmlAt(target).includes(`id="${id}"`) && !htmlAt(target).includes(`name="${id}"`)) errors.push(`${rel || 'index.html'}: missing anchor ${raw}`);
    }
  }
}
if (errors.length) { console.error(errors.map(e=>'FAIL: '+e).join('\n')); process.exitCode=1; }
else console.log(`PASS: six chapters, five case studies, original logo and CV, four portraits, ${checked} local link/asset references. ${external} external references preserved; remote availability not tested.`);
