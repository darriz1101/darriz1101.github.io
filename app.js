{
const D = window.NOI_DUNG, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = matchMedia('(hover: hover)').matches, narrow = matchMedia('(max-width:900px)');
const make = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.append(e); return e; };
const SVG = 'http://www.w3.org/2000/svg';

/* ---------- mỗi lĩnh vực: màu, mép nền, icon. icon = [tên, trái %, trên %, cỡ px, độ nghiêng, chỉ hiện trên màn rộng] ---------- */
const TILE = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const EDGE = {
  phang: 'M0,0 H1440', song: 'M0,52 C240,4 480,4 720,52 S1200,100 1440,52',
  set: 'M0,58 L176,16 L160,48 L350,8 L334,60 L540,20 L522,52 L740,6 L722,58 L920,18 L904,50 L1110,10 L1094,58 L1290,22 L1276,56 L1440,58',
  vom: 'M0,92 Q720,-76 1440,92', bong: 'M0,58' + TILE(12, i => ` a60,${[44, 30, 50, 36][i % 4]} 0 0 1 120,0`),
  gach: 'M0,70' + TILE(12, i => ` V${[70, 34, 58, 14, 46, 80, 26, 62, 38, 72, 20, 54][i]} h120`) + ' V70',
  cot: 'M0,86' + TILE(15, i => ` V${[86, 66, 46, 26, 8][i % 5]} h96`) + ' V86',
  may: 'M0,72' + TILE(4, () => ' a70,52 0 0 1 120,-14 a78,62 0 0 1 140,4 a56,40 0 0 1 100,10'),
};
const LOOK = {
  food: { ink: '#5c1410', sh: '122,31,18', glow: '#fff0a8', edge: 'phang', bi: '#fff6e0', bw: 440, deco: [['bowl', 4, 92, 130, -6], ['lemon', 96.5, 86, 124, 14], ['chili', 93, 33, 104, 20], ['tomato', 85, 29, 74, 8, 1], ['leaf', 79.5, 34, 54, 40, 1], ['egg', 3.5, 50, 92, -10, 1]] },
  beauty: { ink: '#5b2440', sh: '124,59,85', glow: '#ff9cc0', edge: 'song', bi: '#fff', bw: 430, sw: 4, deco: [['rose', 4, 42, 110, 0, 1], ['gemring', 94, 22, 112, 10], ['lipstick', 4, 90, 108, -16], ['bow', 95, 90, 120, 8], ['petal', 80.5, 20, 42, 40, 1], ['sparkle', 86.5, 28, 52, 0, 1], ['petal', 50, 94, 40, -30, 1]] },
  power: { ink: '#ffffff', pi: '#2a1080', sh: '20,8,80', glow: '#ffd400', edge: 'set', bi: '#2a1080', bw: 440, st: '#fff36b', sw: 6, deco: [['dumb', 93, 21, 150, 18], ['kettle', 4, 91, 128, -10], ['plate', 96, 90, 130, 0], ['bolt', 3.5, 44, 118, -12, 1], ['flame', 82.5, 18, 68, 0, 1], ['gear', 86.5, 26, 68, 0, 1]] },
  calm: { ink: '#4a2148', sh: '90,47,88', glow: '#ffdc9a', edge: 'vom', bi: '#4a2148', bw: 500, st: '#fff4e0', sw: 4, deco: [['cloud', 87, 25, 104, 0, 1], ['moon', 92, 16, 84, -10], ['cloud', 97, 42, 110, 0], ['lamp', 3, 50, 108, 0, 1], ['cup', 5, 91, 118, 0], ['house', 95, 88, 130, 0], ['plant', 86, 94, 84, 0, 1]] },
  play: { ink: '#4d1a4a', sh: '122,42,98', glow: '#ffffff', edge: 'bong', bi: '#7a1d62', bw: 450, sw: 7, deco: [['paw', 3.5, 42, 92, -18, 1], ['bone', 94, 22, 112, 24], ['fish', 4, 91, 108, -8], ['playbtn', 96, 90, 100, 10], ['yarn', 87, 25, 72, 0, 1], ['key', 81, 18, 42, 0, 1], ['cursor', 63, 90, 56, 0, 1]] },
  edu: { ink: '#26305e', sh: '70,74,140', glow: '#7ea2ff', edge: 'gach', bi: '#26305e', bw: 380, sw: 4, deco: [['pi', 9, 21, 96, -8], ['setsq', 91, 24, 126, 0], ['pencil', 5, 84, 108, 0], ['root', 95.5, 84, 104, 0], ['flask', 3.5, 50, 80, 4, 1], ['cube', 96.5, 52, 84, 0, 1], ['x2', 25, 18, 58, -6, 1], ['infty', 76, 18, 60, 0, 1]] },
  biz: { ink: '#1d2670', sh: '38,60,134', glow: '#5fb8ff', edge: 'cot', bi: '#1d2670', bw: 560, sw: 4, deco: [['cross', 3.6, 17, 86, 8], ['pie', 97, 13, 92, 0], ['pill', 3.5, 48, 80, -10, 1], ['case', 96, 91, 104, -8], ['shield', 4, 91, 96, 0], ['arrow', 97, 50, 84, 0, 1]] },
  epic: { ink: '#0f2f63', sh: '14,63,125', glow: '#fff0a0', edge: 'may', bi: '#0f2f63', bw: 450, sw: 6, deco: [['balloon', 93, 26, 134, -4], ['lantern', 86, 18, 78, 0, 1], ['pin', 79.5, 20, 58, 0, 1], ['boat', 4, 90, 118, 0], ['mount', 95, 90, 138, 0], ['camera', 3.5, 45, 88, -10, 1], ['cloud', 44, 84, 96, 0, 1]] },
};
const BADGE = { food: [830, 255, 7.77, 47.5, 48.5], beauty: [813, 278, 7.93, 47, 48.5], power: [837, 263, 7.7, 47.5, 49], calm: [1007, 322, 6.4, 47.5, 50.5], play: [872, 262, 7.39, 47.5, 45], edu: [582, 210, 11.08, 41.5, 48], biz: [929, 210, 6.94, 44.5, 48], epic: [827, 264, 7.8, 46.5, 49.5] };   // rộng, cao, cỡ chữ (% bề ngang), tâm chữ x, y (%)
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='${SVG}' width='1440' height='100'>${s}</svg>`)}")`;
const look = (el, ma, g = ma) => { const L = LOOK[ma]; for (const [k, v] of Object.entries({ '--ink': L.ink, '--sh': L.sh, '--glow': L.glow, '--pi': L.pi || L.ink, '--st': L.st || '#fff', '--sw': L.sw || 5, '--g': `url(img/g-${g}.webp)` })) el.style.setProperty(k, v); };
const edge = (el, k) => { el.style.setProperty('--edge', uri(`<path d='${EDGE[k]} V101 H0 Z' stroke='#000' stroke-width='10' stroke-linejoin='round'/>`)); el.style.setProperty('--line', k === 'phang' ? 'none' : uri(`<path d='${EDGE[k]}' fill='none' stroke='#fff' stroke-width='6' stroke-linejoin='round' transform='translate(0,-3)'/>`)); };
const deco = (box, list) => list.forEach(([n, x, y, s, r, w], i) => { const m = make('img', w ? 'only-wide' : y < 25 && x > 60 ? 'lift' : '', box); m.src = `img/i-${n}.webp`; m.alt = ''; m.loading = 'lazy'; m.style.cssText = `left:${x}%;top:${y}%;--s:${s}px;--r:${r}deg;--t:${4.6 + (i * 1.7) % 3.4}s;--d:-${(i * 1.3) % 5}s`; });

/* ---------- dáng khung: đo bán kính theo từng góc nên mọi dáng biến qua lại mượt ---------- */
const N = 220, AN = Array.from({ length: N }, (_, i) => i / N * 2 * Math.PI - Math.PI / 2), CO = AN.map(Math.cos), SI = AN.map(Math.sin), { hypot, min, max, abs, PI } = Math;
const sdBox = (x, y, w, h, r, rt = r) => { r = min(r, w / 2, h / 2); rt = min(rt, w / 2, h > r ? h - r : h / 2); const R = y < 0 ? rt : r, a = abs(x) - w / 2 + R, b = abs(y) - h / 2 + R; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - R; };
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const turn = (x, y, d) => { const a = d * PI / 180, c = Math.cos(a), s = Math.sin(a); return [x * c + y * s, -x * s + y * c]; };
const ngon = (n, x, y, R, r, ro = 0) => { const k = 2 * PI / n, a = ((Math.atan2(x, -y) + ro * PI / 180) % k + k) % k - k / 2, q = hypot(x, y), u = q * Math.sin(a), v = q * Math.cos(a) - (R - r) * Math.cos(PI / n), d = max(abs(u) - (R - r) * Math.sin(PI / n), 0); return (v > 0 ? hypot(d, v) : v) - r; };
const FORM = {
  the: (w, h) => (x, y) => sdBox(x, y, w, h, min(w, h) * .15), nhong: (w, h) => (x, y) => sdBox(x, y, w, h, min(w, h) / 2), tron: (w, h) => (x, y) => hypot(x, y) - min(w, h) / 2,
  vom: (w, h) => (x, y) => sdBox(x, y, w, h, 34, w / 2), xien: (w, h) => (x, y) => sdBox(x + .15 * y, y, w - .15 * h, h, 20) * .97,
  luc: (w, h) => (x, y) => ngon(6, x, y, min(w, h) * .535, 24), bat: (w, h) => (x, y) => ngon(8, x, y, min(w, h) * .535, 22, 22.5), ngu: (w, h) => (x, y) => ngon(5, x, y - h * .03, min(w, h) * .55, 26),
  hoa: (w, h) => (x, y) => (hypot(x, y) - min(w, h) * .43 * (1 + .12 * Math.cos(8 * Math.atan2(y, x)))) * .8,
  meo: (w, h) => (x, y) => { const s = min(w, h) * .5, Y = y - s * .04; let d = smin(hypot(x, Y - s * .10) - s * .80, hypot(abs(x) - s * .30, Y - s * .22) - s * .62, s * .3); for (const o of [-1, 1]) { const [a, b] = turn(x - o * s * .56, Y + s * .60, o * 24); d = smin(d, ngon(3, a, b, s * .52, s * .12), s * .14); } return d; },
  giot: (w, h) => (x, y) => hypot(x, y) - min(w, h) * .40,
};
const radii = (form, w, h) => { const f = FORM[form](w, h); return AN.map((_, i) => { let r = min(w, h) * .1; for (let k = 0; k < 90; k++) { const d = f(CO[i] * r, SI[i] * r); if (d > -.15) break; r += max(-d * .9, .25); } return r; }); };
const path = (R, w, h) => { let s = ''; const X = i => w / 2 + CO[i % N] * R[i % N], Y = i => h / 2 + SI[i % N] * R[i % N]; for (let i = 0; i < N; i++) { const a = X(i), b = Y(i), c = (a + X(i + 1)) / 2, d = (b + Y(i + 1)) / 2; s += (i ? '' : `M${((X(N - 1) + a) / 2).toFixed(1)},${((Y(N - 1) + b) / 2).toFixed(1)}`) + `Q${a.toFixed(1)},${b.toFixed(1)} ${c.toFixed(1)},${d.toFixed(1)}`; } return s + 'Z'; };
const spring = x => x >= 1 ? 1 : 1 - Math.exp(-6.2 * x) * (Math.cos(9 * x) + .62 * Math.sin(9 * x));

const live = new Set(); let raf = 0;
const loop = now => { raf = 0; for (const f of live) f.step(now); if (live.size) raf = requestAnimationFrame(loop); };
class Frame {
  constructor(box, form) {
    this.box = box; this.form = form; this.now = quiet ? form : 'giot'; const S = c => { const s = document.createElementNS(SVG, 'svg'); s.setAttribute('class', c); s.append(document.createElementNS(SVG, 'path')); s.setAttribute('aria-hidden', 'true'); return s; };
    this.v = make('video'); Object.assign(this.v, { muted: true, loop: true, playsInline: true, preload: 'none', disablePictureInPicture: true }); this.v.setAttribute('muted', ''); this.v.tabIndex = -1; const p = [S('sd'), S('gl'), S('st')]; this.p = p.map(s => s.firstChild); box.append(p[0], p[1], this.v, p[2]); this.cache = {};
  }
  get(f) { return this.cache[f] ||= radii(f, this.w, this.h); }
  size(w, h) { if (!w || (w === this.w && h === this.h)) return; this.w = w; this.h = h; this.cache = {}; this.R = this.get(this.now); live.delete(this); this.paint(); }
  paint() { const d = path(this.R, this.w, this.h); for (const p of this.p) p.setAttribute('d', d); this.v.style.clipPath = `path("${d}")`; }
  to(form, ms = 720, wait = 0) { if (form === this.now) return; this.now = form; if (!this.w) return; if (quiet) { this.R = this.get(form); this.paint(); return; } this.A = this.R; this.B = this.get(form); this.t0 = performance.now() + wait; this.ms = ms; live.add(this); raf ||= requestAnimationFrame(loop); }
  step(now) { const x = (now - this.t0) / this.ms; if (x < 0) return; const q = spring(x); this.R = this.A.map((a, i) => a + (this.B[i] - a) * q); if (x >= 1) { this.R = this.B; live.delete(this); } this.paint(); }
}

/* ---------- dựng các phần dự án ---------- */
const frames = new Map(), sizer = new ResizeObserver(L => { for (const e of L) frames.get(e.target)?.size(Math.round(e.contentRect.width), Math.round(e.contentRect.height)); });
const sizeOf = v => v.ngang ? [16 / 9, 'ngang'] : v.vuong ? [1, 'vuông'] : [9 / 16, 'dọc'];
const near = new IntersectionObserver(L => { for (const e of L) if (e.isIntersecting) { const f = frames.get(e.target); f.v.poster = `clip/${f.clip.file}.webp`; near.unobserve(e.target); } }, { rootMargin: '900px 600px' });
const seen = new IntersectionObserver(L => { for (const e of L) { const f = frames.get(e.target); f.inView = e.intersectionRatio > .3; if (f.inView) { if (f.now === 'giot') f.to(f.form, 900, f.i * 80); if (!quiet && !$('#box').open) { if (!f.v.src) f.v.src = `clip/${f.clip.file}-s.mp4`; f.v.play().catch(() => {}); } } else f.v.pause(); } }, { threshold: [0, .31, .6] });
const DRAW = {
  edu: "<path d='M80,60 H1360 M720,0 V120' stroke='#2f62e0' stroke-width='3' opacity='.55'/><path d='M80,60 C160,-20 240,-20 320,60 S480,140 560,60 S720,-20 800,60 S960,140 1040,60 S1200,-20 1280,60' stroke='#ff6a3d' stroke-width='6'/>",
  biz: "<path d='M0,90 H250 l22,-26 l20,26 h46 l18,30 l30,-150 l30,176 l22,-56 h60 l24,-22 l24,22 H640' stroke='#19b9a0' stroke-width='6'/><path d='M640,90 L820,72 L980,80 L1140,34 L1290,44 L1440,-24' stroke='#ff6a2e' stroke-width='7'/>",
};
const wrap = $('#du-an'), all = [];
D.linhVuc.forEach((F, n) => {
  const L = LOOK[F.ma], [bw, bh, bf, bx, by] = BADGE[F.ma], s = make('section', `sec ${F.ma}`, wrap); s.id = F.ma; s.style.zIndex = n + 1; look(s, F.ma); edge(s, L.edge); s.setAttribute('aria-labelledby', `t-${F.ma}`);
  make('div', 'ground', s); make('div', 'line', s); if (F.ma === 'food') make('div', 'sauce', s); if (F.ma === 'calm') make('div', 'hills', s);
  if (DRAW[F.ma]) { const g = document.createElementNS(SVG, 'svg'); g.setAttribute('class', 'draw'); g.setAttribute('viewBox', '0 0 1440 120'); g.setAttribute('preserveAspectRatio', 'xMidYMid slice'); g.setAttribute('fill', 'none'); g.setAttribute('stroke-linejoin', 'round'); g.setAttribute('stroke-linecap', 'round'); g.setAttribute('aria-hidden', 'true'); g.innerHTML = DRAW[F.ma]; s.append(g); }
  const dc = make('div', 'deco', s); dc.setAttribute('aria-hidden', 'true'); deco(dc, L.deco);
  const h = make('div', 'head', s), b = make('div', 'badge', h), t = make('h2', '', b); t.id = `t-${F.ma}`; t.textContent = F.ten; b.style.cssText = `--bw:${L.bw}px;--b:url(img/b-${F.ma}.webp);--ba:${bw}/${bh};--bf:${bf};--bx:${bx}%;--by:${by}%;--bi:${L.bi}`;
  make('p', '', h).textContent = F.moTa; const go = make('button', '', h); go.type = 'button'; go.textContent = `Xem trong showreel ${clock(F.showreel)}`; go.onclick = () => start(F.showreel);
  const row = make('div', 'row', s), wide = F.ma === 'biz' ? F.video.filter(v => v.ngang) : [], cols = []; let stack = null;
  F.video.forEach((v, i) => {
    const [r] = sizeOf(v), round = ['tron', 'luc', 'bat', 'ngu', 'meo', 'hoa'].includes(v.dang), ar = r === 9 / 16 && round ? 1 : r, w = (v.to || 1) * (ar > 1 ? (wide.length ? 1.8 : 2.5) : ar === 1 ? 1.32 : 1);
    if (wide.includes(v)) { if (!stack) { stack = make('div', 'stack', row); cols.push(w); } } else cols.push(w);
    const c = make('button', 'card', wide.includes(v) ? stack : row); c.type = 'button'; c.style.cssText = `--ar:${ar};--cy:${v.cy || '50%'};--mw:${ar > 1 ? 84 : ar === 1 ? 76 : 62};${v.nghieng ? `--rot:${v.nghieng}deg` : ''}`;
    const box = make('span', 'shape', c), f = new Frame(box, v.dang), cap = make('span', 'cap', c); f.clip = v; f.i = i; f.card = c; frames.set(box, f); make('b', '', cap).textContent = v.ten; make('i', '', cap).textContent = v.khach ? `${v.loai}, ${v.khach}` : v.loai; c.setAttribute('aria-label', `${v.ten}, ${v.loai}. Xem lớn`);
    sizer.observe(box); near.observe(box); seen.observe(box); const item = { v, F, r }; all.push(item); c.onclick = () => open(item, c);
    if (hover) { c.onpointerenter = () => f.to('the', 620); c.onpointerleave = () => f.to(f.form, 760); } c.onfocus = () => c.matches(':focus-visible') && f.to('the', 620); c.onblur = () => f.to(f.form, 760);
  });
  row.style.setProperty('--cols', cols.map(c => `minmax(0,${c}fr)`).join(' '));
  let wait = 0; const mid = () => { wait = 0; if (!narrow.matches) return; const R = row.getBoundingClientRect(), x = R.left + R.width / 2; for (const k of $$('.shape', row)) { const q = k.getBoundingClientRect(), f = frames.get(k); if (f.now !== 'giot') f.to(abs(q.left + q.width / 2 - x) < q.width * .3 && row.scrollLeft > 8 ? 'the' : f.form, 620); } };      // điện thoại: khung ở giữa nở ra thành khung đầy đủ
  row.addEventListener('scroll', () => { wait ||= setTimeout(mid, 90); }, { passive: true });
  const a = make('a', '', $('#drop')); a.href = `#${F.ma}`; const im = make('img', '', a); im.src = `img/i-${{ food: 'egg', beauty: 'heart', power: 'dumb', calm: 'cup', play: 'paw', edu: 'pi', biz: 'cross', epic: 'plane' }[F.ma]}.webp`; im.alt = ''; im.loading = 'lazy'; a.append(F.ten); a.onclick = () => { $('#menu').open = false; };
});
document.addEventListener('click', e => { if (!e.target.closest('#menu')) $('#menu').open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#menu').open = false; });

/* ---------- mở đầu và showreel ---------- */
function clock(s) { s = Math.floor(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
const hero = $('#showreel'), teaser = $('#teaser'), full = $('#full'), g = [$('#g1'), $('#g2')]; let gi = 0, theme = 'open';
deco($('#hero-deco'), [['heart', 7, 21, 104, -12], ['egg', 93, 24, 108, 8], ['plane', 95, 58, 124, 22, 1], ['camera', 5, 56, 112, -8, 1], ['dumb', 9, 88, 104, 16], ['paw', 91, 87, 96, 12], ['cup', 12, 39, 74, 0, 1], ['gear', 88, 41, 72, 0, 1], ['pi', 13, 73, 64, -8, 1], ['sparkle', 87.5, 75, 58, 0, 1]]);
const tint = t => { if (t === theme) return; theme = t; gi ^= 1; g[gi].style.setProperty('--g', `url(img/g-${t}.webp)`); g[gi].style.opacity = 1; g[1 - gi].style.opacity = 0; };
D.phan.forEach(([s, ten, ma, ic]) => { const b = make('button', '', $('#chapters')); b.type = 'button'; const im = make('img', '', b); im.src = `img/i-${ic}.webp`; im.alt = ''; b.append(ten); make('small', '', b).textContent = clock(s); b.onclick = () => start(s); });
function start(at = 0) {
  if (!full.src) { full.poster = 'video/bia.webp'; full.src = narrow.matches || navigator.connection?.saveData ? 'video/showreel-720.mp4' : 'video/showreel-1080.mp4'; }
  hero.classList.add('on'); teaser.pause(); teaser.hidden = true; full.hidden = false;
  const seek = () => { full.currentTime = at; }; full.readyState ? seek() : at && full.addEventListener('loadedmetadata', seek, { once: true });
  full.play().catch(() => {}); $('#player').scrollIntoView({ behavior: quiet ? 'auto' : 'smooth' });
}
$('#phat').onclick = () => { start(0); full.focus({ preventScroll: true }); };
full.ontimeupdate = () => { const t = full.currentTime; let k = -1; D.phan.forEach(([s], i) => { if (t >= s - .05) k = i; }); if (t >= 73.8) k = -1; tint(k < 0 ? 'open' : D.phan[k][2]); $$('#chapters button').forEach((b, i) => { if (i !== k) b.removeAttribute('aria-current'); else if (!b.hasAttribute('aria-current')) { b.setAttribute('aria-current', 'true'); const c = $('#chapters'); if (c.scrollWidth > c.clientWidth) c.scrollTo({ left: b.offsetLeft - c.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); } }); };
full.onended = () => { if (document.fullscreenElement) document.exitFullscreen(); hero.classList.remove('on'); full.hidden = true; teaser.hidden = false; tint('open'); $$('#chapters [aria-current]').forEach(b => b.removeAttribute('aria-current')); if (!quiet) teaser.play().catch(() => {}); };
if (!quiet && !navigator.connection?.saveData) { teaser.src = 'video/teaser.mp4'; new IntersectionObserver(([e]) => { if (teaser.hidden) return; e.isIntersecting ? teaser.play().catch(() => {}) : teaser.pause(); }).observe($('#player')); }

/* ---------- xem lớn ---------- */
const box = $('#box'), bv = $('#box-video'); let cur = 0, from = null;
function open(item, el) { from = el || from; show(all.indexOf(item)); if (!full.paused) full.pause(); for (const f of frames.values()) f.v.pause(); box.showModal(); $('#sau').focus({ preventScroll: true }); document.documentElement.style.overflow = 'hidden'; }
function show(i) { cur = (i + all.length) % all.length; const { v, F, r } = all[cur]; look(box, F.ma); box.style.setProperty('--ar', r); box.style.setProperty('--arn', r); box.style.setProperty('--sw2', `${LOOK[F.ma].sw || 5}px`); bv.poster = `clip/${v.file}.webp`; bv.src = `clip/${v.file}-l.mp4`; bv.play().catch(() => {}); $('#box-ten').textContent = v.ten; $('#box-loai').textContent = [F.ten, v.loai, v.khach].filter(Boolean).join(' · '); $('#box-link').hidden = !v.link; if (v.link) $('#box-link').href = v.link; }
bv.onclick = () => bv.paused ? bv.play() : bv.pause(); $('#truoc').onclick = () => show(cur - 1); $('#sau').onclick = () => show(cur + 1); $('#dong').onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); }; box.onkeydown = e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); };
box.onclose = () => { bv.pause(); bv.removeAttribute('src'); bv.load(); document.documentElement.style.overflow = ''; from?.focus({ preventScroll: true }); if (!quiet) for (const f of frames.values()) if (f.inView) f.v.play().catch(() => {}); };

/* ---------- liên hệ ---------- */
const end = $('#lien-he'), C = D.lienHe; edge(end, 'song'); end.style.zIndex = 20;
end.style.setProperty('--glow', '#ffe9b0'); $('.ground', end).insertAdjacentHTML('afterend', '<div class="line"></div>');
deco($('#end-deco'), [['heart', 7, 32, 100, -12], ['camera', 50, 19, 84, 0, 1], ['egg', 26, 21, 82, -10, 1], ['bolt', 74, 21, 80, 14, 1], ['plane', 93, 31, 112, 28], ['pi', 5, 72, 78, 8, 1], ['cup', 95, 74, 92, 0, 1], ['paw', 13, 91, 74, -10], ['gear', 87, 91, 72, 0]]);
if (C.dienThoai) { $('#tel').href = `tel:${C.dienThoai}`; $('#tel span').textContent = C.dienThoai; } else $('#tel').parentElement.remove(); $('#mail').href = `mailto:${C.email}`; $('#mail span').textContent = C.email;
let tb = 0; const bao = s => { const b = $('#bao'); b.textContent = s; b.classList.add('on'); clearTimeout(tb); tb = setTimeout(() => b.classList.remove('on'), 1900); };
$$('[data-copy]').forEach(b => b.onclick = async () => { const s = C[b.dataset.copy]; try { await navigator.clipboard.writeText(s); } catch { const t = make('textarea', '', document.body); t.value = s; t.select(); document.execCommand('copy'); t.remove(); } bao(`Đã chép ${s}`); });
if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'auto' });
}
