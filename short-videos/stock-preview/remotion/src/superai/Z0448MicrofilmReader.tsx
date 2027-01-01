import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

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
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gegelung mikrofilem melalui kanta; gegelung berputar, bingkai bergerak. Teknik: vintaj sepia. */
const SE = '#e6d2a8', DK = '#3a2a1a', GN = '#2f5a48';
const BG = (c: any) => { fill(c, rad(c, 960, 480, 1200, '#f0dfb8', [0.7, '#d0b27c'], '#8f6c40')); c.fillStyle = lin(c, 0, 850, 0, H, '#6a4a2c', '#3a2616'); c.fillRect(0, 880, W, 200); for (let i = 0; i < 18; i++) { const r = mulberry32(i); line(c, [[0, 888 + r() * 190], [W, 888 + r() * 190]], al('#20140a', 0.2), 2); } grain(c, 12000, '#5a3a18', 0.2, 2); sh(c, 960, 950, 820, 60, 0.5); };
const DR = (c: any, t: number) => {
  const reel = (x: number, y: number, R: number, fillR: number, rot: number) => { circ(c, x + 8, y + 12, R, al('#20140a', 0.35)); circ(c, x, y, R, lin(c, x - R, y - R, x + R, y + R, '#3f7560', GN, '#1a3a2e')); circ(c, x, y, fillR, '#2a1c12'); for (let i = 1; i < 9; i++) circ(c, x, y, fillR * (0.4 + i * 0.066), null, al('#8a6a40', 0.5), 2); at(c, x, y, rot, 1, () => { for (let i = 0; i < 3; i++) { c.rotate(TAU / 3); path(c, `M-26 -44 Q0 -56 26 -44 L${R * 0.42} ${-R * 0.78} Q0 ${-R * 0.96} ${-R * 0.42} ${-R * 0.78}Z`, al('#d0b27c', 0.95), '#1a3a2e', 5); path(c, `M-26 -44 Q0 -56 26 -44 L${R * 0.42} ${-R * 0.78} Q0 ${-R * 0.96} ${-R * 0.42} ${-R * 0.78}Z`, al('#2a1c12', fillR / R * 0.75)); } circ(c, 0, 0, 36, '#d9b25f', '#1a3a2e', 5); for (let i = 0; i < 6; i++) circ(c, Math.cos((i * TAU) / 6) * 22, Math.sin((i * TAU) / 6) * 22, 4, DK); circ(c, 0, 0, 9, DK); }); circ(c, x, y, R, null, '#1a3a2e', 7); };
  const X0 = 360, X1 = 1560, Y = 330, P = 1440; // laluan filem
  const F = [[X0 - 150, Y + 90], [470, 640], [700, 700], [1220, 700], [1450, 640], [X1 + 150, Y + 90]];
  // rangka mesin
  rr(c, 560, 250, 800, 640, 30, lin(c, 560, 0, 1360, 0, '#3f7560', GN, '#1f4536')); rr(c, 600, 290, 720, 330, 18, '#1a120a'); rr(c, 480, 840, 960, 70, 14, lin(c, 0, 840, 0, 910, '#3f7560', '#1f4536')); rr(c, 640, 900, 90, 26, 6, DK); rr(c, 1190, 900, 90, 26, 6, DK); reel(X0, Y, 200, 168 - 0 * t, TAU * t * 2); reel(X1, Y, 200, 120, TAU * t * 2);
  // filem
  line(c, F, '#1c120a', 92); for (let i = 0; i < 60; i++) { const u = fr(i / 60 + t * (1 / 1) * 0.2 * 5 / 1), p = along(F, u), nx = -Math.sin(p[2]), ny = Math.cos(p[2]); for (const s of [-1, 1]) at(c, p[0] + nx * s * 37, p[1] + ny * s * 37, p[2], 1, () => rr(c, -7, -5, 14, 10, 2, SE)); } const art = (k: number, a: number) => { rr(c, -46, -27, 92, 54, 4, mix('#b8965a', '#fbeecb', a)); if (k === 0) { poly(c, [[-40, 22], [-12, -14], [8, 8], [22, -6], [40, 22]], DK); circ(c, 26, -14, 7, DK); } else if (k === 1) for (let q = 0; q < 4; q++) rr(c, -36, -19 + q * 11, 72 - (q % 3) * 18, 5, 2, DK); else if (k === 2) { circ(c, 0, 0, 20, null, DK, 5); ell(c, 0, 0, 8, 20, 0, null, DK, 3); line(c, [[-20, 0], [20, 0]], DK, 3); } else if (k === 3) for (let q = 0; q < 5; q++) rr(c, -36 + q * 15, 18 - [14, 26, 20, 36, 30][q], 11, [14, 26, 20, 36, 30][q], 1, DK); else { rr(c, -24, -14, 48, 30, 2, null, DK, 4); poly(c, [[-30, -14], [30, -14], [0, -25]], DK); } };
  for (let i = 0; i < 15; i++) { const u = fr(i / 15 + t), p = along(F, u); at(c, p[0], p[1], p[2], 0.98, () => art(i % 5, Math.exp(-(((p[0] - 960) / 90) ** 2)))); }
  // skrin: bingkai diperbesar mengikut langkah
  const q = t * 15, k = fr(q + 0.5); clip(c, () => { c.beginPath(); c.roundRect(600, 290, 720, 330, 18); }, () => { fill(c, rad(c, 960, 455, 480, '#fff6d8', '#c9a866')); for (let j = -1; j < 2; j++) { const idx = ((-Math.floor(q + 0.5) + 7 + j) % 5 + 50) % 5; at(c, 960 + (ss(0.12, 0.5, k) - 1 + j + 0 * k + (k > 0.5 ? 0 : 0)) * 560 + 560 * 0, 455, 0, 5.2, () => { c.beginPath(); art(idx, 1); }); } c.fillStyle = rad(c, 960, 455, 500, al('#000000', 0), [0.7, al('#000000', 0)], al('#2a1606', 0.55)); c.fillRect(600, 290, 720, 330); for (let j = 0; j < 9; j++) { const r = mulberry32(j + Math.floor(t * 60) * 0 + 3), xx = 620 + fr(r() + t * (j % 3 + 1)) * 680; line(c, [[xx, 290], [xx, 620]], al(DK, 0.12), 1.5); } }); rr(c, 600, 290, 720, 330, 18, null, '#d9b25f', 9);
  circ(c, 960, 700, 92, al('#fff4c8', 0.3)); circ(c, 960, 700, 92, null, '#d9b25f', 20); circ(c, 960, 700, 92, null, DK, 4); ell(c, 926, 664, 26, 15, -0.7, al('#ffffff', 0.6)); poly(c, [[890, 628], [1030, 628], [1000, 620], [920, 620]], al('#fff4c8', 0.6));
};
export const Z0448MicrofilmReader: React.FC = () => <Scene bg={BG} draw={DR} />;
