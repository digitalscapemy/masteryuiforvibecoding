import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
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
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bot dayung tanpa pendayung, dayung serentak; dayung mengayun, bot maju. Teknik: minimal atas. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#2fa39c', '#14706f')); for (let i = 0; i < 90; i++) { const r = mulberry32(i); ell(c, r() * W, r() * H, 60 + r() * 160, 6 + r() * 12, 0, al(r() > 0.5 ? '#5fc8bc' : '#0f5f62', 0.18)); } };
const DR = (c: any, t: number) => {
  for (let i = 0; i < 44; i++) { const r = mulberry32(i + 9), v = 1 + Math.floor(r() * 2), x = fr(r() - t * v) * (W + 300) - 150, y = r() * H, l = 40 + r() * 110; path(c, `M${x} ${y} q${l / 4} -9 ${l / 2} 0 t${l / 2} 0`, null, al('#c8f4ea', 0.28), 4); } for (let k = -1; k < 5; k++) for (const y of [270, 810 - 0]) { void y; }
  for (const [by, sp] of [[62, 0], [1018, 0]] as any[]) for (let i = 0; i < 26; i++) { const x = ((i / 26 - t * 2 / 26 * 13 + 8) % 1 + 1) % 1 * (W + 80) - 40; void sp; circ(c, x + 3, by + 5, 11, 'rgba(4,50,52,0.35)'); circ(c, x, by, 11, i % 2 ? '#ffffff' : '#e8483f'); }
  const boat = (y: number, K: string, dx: number, ph: number) => { const q = fr(t * 8 + ph), pull = q < 0.45, bw = ss(-0.02, 0.06, q) * (1 - ss(0.4, 0.5, q)) + ss(0.94, 1.02, q), a = pull ? lerp(-0.62, 0.62, ss(0, 1, q / 0.45)) : lerp(0.62, -0.62, ss(0, 1, (q - 0.45) / 0.55)), X = 660 + dx + 24 * Math.sin(TAU * (t * 8 + ph) - 0.6), L = 520; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) for (let w = 0; w < 4; w++) { const u = (q + w) / 4, px = X + 340 - i * 200 - 120 - u * 900, r = 12 + u * 46; if (q < 0.4 && w === 0) continue; c.beginPath(); c.arc(px, y + s * 178, r, 0, TAU); paint(c, al('#e8fff8', 0.12 * (1 - u)), al('#ffffff', 0.6 * (1 - u)), 4); } for (const s of [-1, 1]) poly(c, [[X + L, y], [X - L - 420, y + s * 130], [X - L - 420, y + s * 118], [X + L - 60, y]], al('#e8fff8', 0.3)); path(c, `M${X + L + 8} ${y + 20} Q${X + 200} ${y + 66} ${X - L + 10} ${y + 22} Q${X + 200} ${y - 20} ${X + L + 8} ${y + 20}Z`, 'rgba(4,50,52,0.35)'); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const ox = X + 340 - i * 200, oy = y + s * 54; at(c, ox + 7, oy + 15, s * (Math.PI / 2 + a), 1, () => { c.globalAlpha = 0.3 * (1 - clamp(bw)); rr(c, 118, -13, 62, 26, 9, '#04393c'); c.globalAlpha = 1; }); at(c, ox, oy, s > 0 ? Math.PI / 2 + a : -Math.PI / 2 - a, 1, () => { rr(c, -30, -4, 160, 8, 4, '#fff6e0'); rr(c, 112, -7 - 8 * bw, 66, 14 + 16 * bw, 7, mix(K, '#14706f', 0.3 * bw)); rr(c, 112, -7 - 8 * bw, 20, 14 + 16 * bw, 6, '#ffffff'); }); line(c, [[ox - 32, y + s * 22], [ox, oy], [ox + 32, y + s * 22]], '#c8d4d4', 5); circ(c, ox, oy, 8, '#35525a'); } path(c, `M${X + L} ${y} Q${X + 250} ${y - 40} ${X - 100} ${y - 38} Q${X - 360} ${y - 32} ${X - L} ${y} Q${X - 360} ${y + 32} ${X - 100} ${y + 38} Q${X + 250} ${y + 40} ${X + L} ${y}Z`, K === '#ffffff' ? '#ffffff' : K); path(c, `M${X + L - 120} ${y} Q${X + 230} ${y - 24} ${X - 100} ${y - 23} Q${X - 300} ${y - 22} ${X - L + 110} ${y} Q${X - 300} ${y + 22} ${X - 100} ${y + 23} Q${X + 230} ${y + 24} ${X + L - 120} ${y}Z`, K === '#ffffff' ? '#dfe8e8' : mix(K, '#3a0a0a', 0.3)); for (let i = 0; i < 4; i++) { const sx = X + 328 - i * 200 - a * 34; rr(c, sx - 26, y - 17, 44, 34, 8, K === '#ffffff' ? '#e8483f' : '#ffffff'); circ(c, sx - 4, y, 9, mix('#1f7a74', '#ffe08a', Math.exp(-q * 4))); } rr(c, X - L + 130, y - 11, 42, 22, 6, '#35525a'); circ(c, X - L + 151, y, 6, '#ffe08a'); circ(c, X + L - 14, y, 9, '#ffffff'); };
  boat(290, '#e8483f', 40, 0); boat(790, '#ffffff', -70 + 40 * wave(t, 1), 0);
};
export const Z0561RowingShells: React.FC = () => <Scene bg={BG} draw={DR} />;
