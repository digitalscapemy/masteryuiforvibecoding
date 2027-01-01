import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** corak burung silang-jahit terisi sedikit demi sedikit; jahitan muncul dan pudar. Teknik: sulaman. */
const PT_ = ['..............GG..............', '.....RR......GGG......RR......', '....RYYR....GGg......RYYR.....', '....RYYR..GGGg.......RYYR.....', '.....RR..gGG..........RR......', '......g.gG.............g......', '.......gg......BBBB...gg......', '...GG...g....BBBBBBB..g..GG...', '..GGGg..g...BBBBBBKBB.g.gGGG..', '...GGggg...BBBBBBBBBBYYggGG...', '.......g..BBbBBBBBBBB..g......', '.......gBBbbbBBBBBWWB.g.......', '.....BBBbbbbBBBBWWWW..g.......', '...BBBBbbbbBBBBWWWWW.g........', '.BBBB.bbbbBBBWWWWWW..g........', 'BBB....bbBBBWWWWWW..gg........', '........BBBWWWWW...gG.........', '.........YY..YY...gGGg........', '.gggggggggggggggggggggggggggg.', '...GG....GGg....gGG....GG.....', '..GGGG..GGG......GGG..GGGG....', '...RR....RR......RR....RR.....'];
const CO: any = {G: '#2f8a4a', g: '#5fb05a', R: '#d8343f', Y: '#f0b93a', B: '#2f6fc0', b: '#8ab8e8', W: '#f4d8a8', K: '#1a1a22'};
const S = 30, OX = 120, OY = 90;
const LS = (() => { const o: any[] = []; PT_.forEach((R, y) => [...R].forEach((k, x) => { if (k !== '.') o.push([x, y, CO[k]]); })); return o; })();
const BG = (c: any) => { fill(c, '#f8f5ec'); for (let y = 0; y < H; y += 15) for (let x = 0; x < W; x += 15) { c.fillStyle = al('#b8b09a', 0.3); c.fillRect(x, y, 3.4, 3.4); c.fillStyle = al('#ffffff', 0.7); c.fillRect(x + 5, y + 5, 7, 7); } c.fillStyle = lin(c, 0, 0, W, H, al('#ffffff', 0.2), al('#a89a78', 0.22)); c.fillRect(0, 0, W, H); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .74);
  const st = (x0: number, y0: number, x1: number, y1: number, k: string, a: number, w = 9) => { line(c, [[x0 + 1.5, y0 + 3], [x1 + 1.5, y1 + 3]], `rgba(60,40,20,${0.3 * a})`, w); line(c, [[x0, y0], [x1, y1]], al(k, a), w); line(c, [[lerp(x0, x1, 0.15) - 1, lerp(y0, y1, 0.15) - 2], [lerp(x0, x1, 0.85) - 1, lerp(y0, y1, 0.85) - 2]], al(mix(k, '#ffffff', 0.5), 0.6 * a), w * 0.28); }; const n = LS.length, hd = ss(0.0, 1, clamp(t / 0.78)) * 0.15 * n + clamp(t / 0.78) * 0.85 * n, tl = ss(0.88, 0.995, t); const X = (x: number) => OX + x * S + 60, Y = (y: number) => OY + y * S + 90;
  LS.forEach(([x, y, k], i) => { const a = 1 - ss((i / n) * 0.7, (i / n) * 0.7 + 0.3, tl), q = hd - i; if (q <= 0 || a <= 0) return; const e1 = clamp(q * 2), e2 = clamp(q * 2 - 1), p = 4; st(X(x) + p, Y(y) + S - p, lerp(X(x) + p, X(x) + S - p, e1), lerp(Y(y) + S - p, Y(y) + p, e1), mix(k, '#000000', 0.1), a); if (e2 > 0) st(X(x) + p, Y(y) + p, lerp(X(x) + p, X(x) + S - p, e2), lerp(Y(y) + p, Y(y) + S - p, e2), k, a); });
  for (let i = 0; i < 64; i++) { const k = i % 4 < 2 ? '#d8343f' : '#2f8a4a'; for (const y of [30, H - 54]) { const x = i * 30 + 4; st(x, y + 22, x + 22, y, k, 1, 7); st(x, y, x + 22, y + 22, k, 1, 7); } }
  const i = Math.min(n - 1, Math.floor(hd)), L = LS[i], q = clamp(hd - i), m = fr(q * 2), sc = q < 0.5, px = lerp(X(L[0]) + 4, X(L[0]) + S - 4, m), py = sc ? lerp(Y(L[1]) + S - 4, Y(L[1]) + 4, m) : lerp(Y(L[1]) + 4, Y(L[1]) + S - 4, m), on = ss(0, 0.03, t) * (1 - ss(0.79, 0.85, t)); if (on > 0) { c.globalAlpha = on; const a = -0.75, e = [px + Math.cos(a) * 190, py + Math.sin(a) * 190 - 10]; smooth(c, [[px, py], [px + 60, py + 40], [1260 + 30 * wave(t, 2), 620], [1420, 380], [e[0] + 60, e[1] - 60], e], null, L[2], 6, false); sh(c, px + 90, py + 20, 110, 18, 0.3, '#3a2a10'); line(c, [[px, py], e], '#7a828c', 11); line(c, [[px, py], e], '#f0f3f6', 5); ell(c, e[0] - 8, e[1] + 8, 9, 3, a, '#4a505a'); c.globalAlpha = 1; }
  // gelendong benang kanan
  ['#2f6fc0', '#d8343f', '#2f8a4a', '#f0b93a'].forEach((k, j) => { const x = 1480 + (j % 2) * 210, y = 320 + Math.floor(j / 2) * 290, w = k === (L[2] === '#8ab8e8' ? '#2f6fc0' : L[2]) ? 1 : 0; sh(c, x + 12, y + 104, 100, 20, 0.35, '#3a2a10'); rr(c, x - 74, y - 104, 148, 30, 10, '#d8a86a', '#8a5a2a', 3); rr(c, x - 74, y + 74, 148, 30, 10, '#d8a86a', '#8a5a2a', 3); rr(c, x - 56, y - 76, 112, 152, 12, lin(c, x - 56, 0, x + 56, 0, mix(k, '#000000', 0.35), [0.35, mix(k, '#ffffff', 0.25)], mix(k, '#000000', 0.4))); for (let l = 0; l < 15; l++) { const yy = y - 70 + fr(l / 15 + w * t * 4 / 15 * 0) * 148; line(c, [[x - 54, yy + 4], [x + 54, yy - 4 + 3 * Math.sin(TAU * t * 6 * w + l)]], al('#ffffff', 0.22), 3); } });
};
export const Z0543CrossStitchProgress: React.FC = () => <Scene bg={BG} draw={DR} />;
